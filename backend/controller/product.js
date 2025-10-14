const express = require("express");
const router = express.Router();
const Product = require("../model/product");
const { upload } = require("../multer.js");
const catchAsyncError = require("../middleware/catchAsyncErrors");
const Shop = require("../model/shop.js");
const ErrorHandler = require("../utils/ErrorHandler.js");
const { isSeller, isAuthenticated, isAdmin } = require("../middleware/auth");
const order = require("../model/order.js");
const cloudinary = require("cloudinary").v2;

// ✅ Create Product (Cloudinary Integration)
router.post(
  "/create-product",
  upload.array("images"),
  catchAsyncError(async (req, res, next) => {
    try {
      const shopId = req.body.shopId;
      const shopDoc = await Shop.findById(shopId);
      if (!shopDoc) {
        return next(new ErrorHandler("Shop Id is invalid!", 400));
      }

      const files = req.files;
      const productData = req.body;

      // ✅ Upload images to Cloudinary
      const uploadedImages = await Promise.all(
        files.map(async (file) => {
          const base64String = file.buffer.toString("base64");
          const dataURI = `data:${file.mimetype};base64,${base64String}`;

          // Upload new avatar
          const result = await cloudinary.uploader.upload(dataURI, {
            folder: "products",
          });
          return {
            public_id: result.public_id,
            url: result.secure_url,
          };
        })
      );

      productData.images = uploadedImages;
      productData.shop = shopDoc;

      const product = await Product.create(productData);

      res.status(201).json({
        success: true,
        product,
      });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ✅ Get all products of a shop
router.get(
  "/get-all-products-shop/:id",
  catchAsyncError(async (req, res, next) => {
    try {
      const products = await Product.find({ shopId: req.params.id });
      res.status(201).json({
        success: true,
        products,
      });
    } catch (error) {
      return next(new ErrorHandler(error, 400));
    }
  })
);

// ✅ Get all products (for users)
router.get("/get-all-products", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ✅ Delete product (Cloudinary Cleanup)
router.delete(
  "/delete-shop-product/:id",
  isSeller,
  catchAsyncError(async (req, res, next) => {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) {
        return next(new ErrorHandler("Product not found with this ID", 404));
      }

      // Delete all product images from Cloudinary
      if (product.images && product.images.length > 0) {
        for (const img of product.images) {
          await cloudinary.uploader.destroy(img.public_id);
        }
      }

      await Product.findByIdAndDelete(req.params.id);

      res.status(201).json({
        success: true,
        message: "Product deleted successfully!",
      });
    } catch (error) {
      return next(new ErrorHandler(error, 400));
    }
  })
);

// ✅ Get single product by ID
router.get("/product/:id", async (req, res) => {
  try {
    const product = await Product.findOne({ _id: req.params.id });
    if (!product) return res.status(404).json({ message: "Product not found" });

    res.status(200).json({ success: true, product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Review for a product
router.put(
  "/create-new-review",
  isAuthenticated,
  catchAsyncError(async (req, res, next) => {
    try {
      const { user, rating, comment, productId, orderId } = req.body;
      const product = await Product.findById(productId);

      const review = {
        user,
        rating,
        comment,
        productId,
      };

      const isReviewed = product.reviews.find(
        (rev) => rev.user._id === req.user._id
      );

      if (isReviewed) {
        product.reviews.forEach((rev) => {
          if (rev.user._id === req.user._id) {
            rev.rating = rating;
            rev.comment = comment;
            rev.user = user;
          }
        });
      } else {
        product.reviews.push(review);
      }

      let avg = 0;
      product.reviews.forEach((rev) => {
        avg += rev.rating;
      });

      product.ratings = avg / product.reviews.length;
      await product.save({ validateBeforeSave: false });

      await order.findByIdAndUpdate(
        orderId,
        { $set: { "cart.$[elem].isReviewed": true } },
        { arrayFilters: [{ "elem._id": productId }], new: true }
      );

      res.status(200).json({
        success: true,
        message: "Reviewed successfully!",
      });
    } catch (error) {
      return next(new ErrorHandler(error, 500));
    }
  })
);

// ✅ Admin: Get all products
router.get(
  "/admin-all-products",
  isAuthenticated,
  isAdmin("Admin"),
  catchAsyncError(async (req, res, next) => {
    try {
      const products = await Product.find().sort({ createdAt: -1 });
      res.status(201).json({
        success: true,
        products,
      });
    } catch (error) {
      return next(new ErrorHandler(error, 500));
    }
  })
);

module.exports = router;
