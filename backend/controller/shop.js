const express = require("express");
const ErrorHandler = require("../utils/ErrorHandler");
const path = require("path");
const { upload } = require("../multer");
const Shop = require("../model/shop");
const catchAsyncErrors = require("../middleware/catchAsyncErrors");
const jwt = require("jsonwebtoken");
const sendMail = require("../utils/sendMail");
const sendShopToken = require("../utils/sendShopToken");
const { isSeller, isAdmin, isAuthenticated } = require("../middleware/auth");
const cloudinary = require("cloudinary").v2;
const router = express.Router();

// ✅ Create Shop (Cloudinary Upload)
router.post("/create-shop", upload.single("file"), async (req, res, next) => {
  try {
    const { email, name, password, address, phoneNumber, zipCode } = req.body;

    const sellerEmail = await Shop.findOne({ email });
    if (sellerEmail) {
      return next(new ErrorHandler("Shop already exists", 400));
    }

    const base64String = req.file.buffer.toString("base64");
    const dataURI = `data:${req.file.mimetype};base64,${base64String}`;

    // Upload new avatar
    const result = await cloudinary.uploader.upload(dataURI, {
      folder: "shop_avatars",
    });

    const shopData = {
      name,
      email,
      password,
      address,
      phoneNumber,
      zipCode,
      avatar: {
        public_id: result.public_id,
        url: result.secure_url,
      },
    };

    // ✅ Generate activation token
    const activationToken = createActivationToken(shopData);
    const activationUrl = `https://multivenderecomerce.vercel.app/seller/activation/${activationToken}`;

    await sendMail({
      email: shopData.email,
      subject: "Activate your Shop",
      message: `Hello ${shopData.name}, please click here to activate your shop: ${activationUrl}`,
    });

    res.status(201).json({
      success: true,
      message: `Please check your email: ${shopData.email} to activate your shop`,
    });
  } catch (error) {
    return next(new ErrorHandler(error.message, 400));
  }
});

// ✅ Create activation token
const createActivationToken = (shop) => {
  return jwt.sign(shop, process.env.ACTIVATION_SECRET, {
    expiresIn: "5m",
  });
};

// ✅ Activate shop
router.post(
  "/activation",
  catchAsyncErrors(async (req, res, next) => {
    try {
      const { activation_token } = req.body;
      const newShop = jwt.verify(
        activation_token,
        process.env.ACTIVATION_SECRET
      );

      if (!newShop) {
        return next(new ErrorHandler("Invalid Token", 400));
      }

      const { name, email, password, avatar, address, phoneNumber, zipCode } =
        newShop;

      let shop = await Shop.findOne({ email });
      if (shop) return next(new ErrorHandler("Shop already exists", 400));

      shop = await Shop.create({
        name,
        email,
        password,
        avatar,
        address,
        phoneNumber,
        zipCode,
      });

      sendShopToken(shop, 201, res);
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ✅ Login shop
router.post(
  "/login-shop",
  catchAsyncErrors(async (req, res, next) => {
    try {
      const { email, password } = req.body;
      if (!email || !password)
        return next(new ErrorHandler("Please provide all fields", 400));

      const user = await Shop.findOne({ email }).select("+password");
      if (!user) return next(new ErrorHandler("User doesn't exist!", 400));

      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid)
        return next(new ErrorHandler("Invalid credentials", 400));

      sendShopToken(user, 201, res);
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ✅ Load seller
router.get(
  "/getseller",
  isSeller,
  catchAsyncErrors(async (req, res, next) => {
    try {
      const seller = await Shop.findById(req.seller._id);
      if (!seller) return next(new ErrorHandler("Seller not found", 404));

      res.status(200).json({ success: true, seller });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ✅ Logout seller
router.get(
  "/logout",
  isSeller,
  catchAsyncErrors(async (req, res, next) => {
    try {
      res.cookie("seller_token", null, {
        expires: new Date(Date.now()),
        httpOnly: true,
        sameSite: "none",
        secure: true,
      });
      res.status(200).json({ success: true, message: "Logout successful!" });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ✅ Get shop info by ID
router.get(
  "/get-shop-info/:id",
  catchAsyncErrors(async (req, res, next) => {
    try {
      const shop = await Shop.findById(req.params.id);
      res.status(201).json({ success: true, shop });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ✅ Update shop avatar (Cloudinary)
router.put(
  "/update-shop-avatar",
  isSeller,
  upload.single("file"),
  catchAsyncErrors(async (req, res, next) => {
    try {
      const shop = await Shop.findById(req.seller._id);
      if (!shop) return next(new ErrorHandler("Shop not found", 404));

      // Delete old Cloudinary image if exists
      if (shop.avatar && shop.avatar.public_id) {
        await cloudinary.uploader.destroy(shop.avatar.public_id);
      }

      // Upload new avatar
      const base64String = req.file.buffer.toString("base64");
      const dataURI = `data:${req.file.mimetype};base64,${base64String}`;

      // Upload new avatar
      const result = await cloudinary.uploader.upload(dataURI, {
        folder: "user_avatars",
      });

      shop.avatar = {
        public_id: result.public_id,
        url: result.secure_url,
      };
      await shop.save();

      res.status(200).json({
        success: true,
        message: "Shop avatar updated successfully",
        shop,
      });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ✅ Update seller info
router.put(
  "/update-seller-info",
  isSeller,
  catchAsyncErrors(async (req, res, next) => {
    try {
      const { name, description, address, phoneNumber, zipCode } = req.body;
      const shop = await Shop.findById(req.seller._id);
      if (!shop) return next(new ErrorHandler("Seller not found", 404));

      shop.name = name;
      shop.description = description;
      shop.address = address;
      shop.phoneNumber = phoneNumber;
      shop.zipCode = zipCode;

      await shop.save({ validateBeforeSave: false });
      res.status(200).json({ success: true, shop });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ✅ Admin: get all sellers
router.get(
  "/admin-all-sellers",
  isAuthenticated,
  isAdmin("Admin"),
  catchAsyncErrors(async (req, res, next) => {
    try {
      const sellers = await Shop.find().sort({ createdAt: -1 });
      res.status(201).json({ success: true, sellers });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ✅ Admin: delete seller
router.delete(
  "/delete-seller/:id",
  isAuthenticated,
  isAdmin("Admin"),
  catchAsyncErrors(async (req, res, next) => {
    try {
      const seller = await Shop.findById(req.params.id);
      if (!seller) return next(new ErrorHandler("Seller not found", 404));

      // Delete Cloudinary avatar
      if (seller.avatar && seller.avatar.public_id) {
        await cloudinary.uploader.destroy(seller.avatar.public_id);
      }

      await Shop.findByIdAndDelete(req.params.id);
      res
        .status(201)
        .json({ success: true, message: "Seller deleted successfully" });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ✅ Update payment methods
router.put(
  "/update-payment-methods",
  isSeller,
  catchAsyncErrors(async (req, res, next) => {
    try {
      const { withdrawMethod } = req.body;
      const seller = await Shop.findByIdAndUpdate(
        req.seller._id,
        { withdrawMethod },
        { new: true }
      );
      res.status(201).json({ success: true, seller });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ✅ Delete withdraw method
router.delete(
  "/delete-withdraw-method",
  isSeller,
  catchAsyncErrors(async (req, res, next) => {
    try {
      const seller = await Shop.findById(req.seller._id);
      if (!seller) return next(new ErrorHandler("Seller not found", 404));

      seller.withdrawMethod = null;
      await seller.save();

      res.status(200).json({ success: true, seller });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

module.exports = router;
