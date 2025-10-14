const express = require("express");
const router = express.Router();
const ErrorHandler = require("../utils/ErrorHandler");
const path = require("path");
const { upload } = require("../multer");
const cloudinary = require("cloudinary").v2;
const User = require("../model/user");
const fs = require("fs");
const catchAsyncErrors = require("../middleware/catchAsyncErrors");
const jwt = require("jsonwebtoken");
const sendMail = require("../utils/sendMail");
const sendToken = require("../utils/jwtToken");
const { isAuthenticated, isAdmin } = require("../middleware/auth");

// ============================= //
//     CREATE NEW USER (SignUp)  //
// ============================= //
router.post("/create-user", upload.single("file"), async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const userEmail = await User.findOne({ email });

    if (userEmail) {
      return next(new ErrorHandler("User already exists", 400));
    }

    // Ensure image is uploaded
    if (!req.file) {
      return next(new ErrorHandler("Avatar image is required", 400));
    }

    const base64String = req.file.buffer.toString("base64");
    const dataURI = `data:${req.file.mimetype};base64,${base64String}`;

    // Upload new avatar
    const myCloud = await cloudinary.uploader.upload(dataURI, {
      folder: "user_avatars",
    });
    const user = {
      name,
      email,
      password,
      avatar: {
        public_id: myCloud.public_id,
        url: myCloud.secure_url,
      },
    };

    // Generate Activation Token
    const activationToken = createActivationToken(user);
    const activationUrl = `https://multivenderecomerce.vercel.app/activation/${activationToken}`;

    try {
      await sendMail({
        email: user.email,
        subject: "Activate your account",
        message: `Hello ${user.name}, please click here to activate your account: ${activationUrl}`,
      });

      res.status(201).json({
        success: true,
        message: `Please check your email (${user.email}) to activate your account.`,
      });
    } catch (error) {
      return next(new ErrorHandler("Failed to send activation email", 500));
    }
  } catch (error) {
    return next(new ErrorHandler(error.message, 400));
  }
});

const createActivationToken = (user) => {
  return jwt.sign(user, process.env.ACTIVATION_SECRET, {
    expiresIn: "5m",
  });
};

// ============================= //
//        ACTIVATE USER          //
// ============================= //
router.post(
  "/activation",
  catchAsyncErrors(async (req, res, next) => {
    try {
      const { activation_token } = req.body;
      const newUser = jwt.verify(
        activation_token,
        process.env.ACTIVATION_SECRET
      );

      if (!newUser) {
        return next(new ErrorHandler("Invalid or expired token", 400));
      }

      const { name, email, avatar, password } = newUser;
      let user = await User.findOne({ email });
      if (user) {
        return next(new ErrorHandler("User already exists", 400));
      }

      user = await User.create({
        name,
        email,
        avatar,
        password,
      });

      sendToken(user, 201, res);
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ============================= //
//           LOGIN USER          //
// ============================= //
router.post(
  "/login-user",
  catchAsyncErrors(async (req, res, next) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return next(new ErrorHandler("Please provide all fields!", 400));
      }

      const user = await User.findOne({ email }).select("+password");
      if (!user) {
        return next(new ErrorHandler("User doesn't exist!", 400));
      }

      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        return next(new ErrorHandler("Incorrect email or password", 400));
      }

      sendToken(user, 201, res);
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ============================= //
//         LOAD USER             //
// ============================= //
router.get(
  "/getuser",
  isAuthenticated,
  catchAsyncErrors(async (req, res, next) => {
    try {
      const user = await User.findById(req.user.id);
      if (!user) return next(new ErrorHandler("User not found", 404));

      res.status(200).json({
        success: true,
        user,
      });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ============================= //
//           LOGOUT              //
// ============================= //
router.post(
  "/logout",
  isAuthenticated,
  catchAsyncErrors(async (req, res, next) => {
    try {
      res.clearCookie("token", {
        httpOnly: true,
        path: "/",
        sameSite: "none",
        secure: true,
      });

      res.status(200).json({
        success: true,
        message: "Logged out successfully!",
      });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ============================= //
//      UPDATE USER INFO         //
// ============================= //
router.put(
  "/update-user-info",
  isAuthenticated,
  catchAsyncErrors(async (req, res, next) => {
    try {
      const { email, name, phoneNumber } = req.body;
      const user = await User.findById(req.user.id);
      if (!user) return next(new ErrorHandler("User not found", 404));

      user.name = name || user.name;
      user.email = email || user.email;
      user.phoneNumber = phoneNumber || user.phoneNumber;

      await user.save();

      res.status(200).json({
        success: true,
        user,
      });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ============================= //
//      UPDATE USER AVATAR       //
// ============================= //
router.put(
  "/update-avatar",
  isAuthenticated,
  upload.single("image"),
  catchAsyncErrors(async (req, res, next) => {
    try {
      const existUser = await User.findById(req.user.id);
      if (!req.file) {
        return next(new ErrorHandler("No image file provided", 400));
      }

      // Delete old avatar from Cloudinary
      if (existUser.avatar && existUser.avatar.public_id) {
        await cloudinary.uploader.destroy(existUser.avatar.public_id);
      }

      // Upload new avatar
      const result = await cloudinary.uploader.upload(req.file, {
        folder: "user_avatars",
      });

      existUser.avatar = {
        public_id: result.public_id,
        url: result.secure_url,
      };

      await existUser.save();

      // Delete local file
      fs.unlink(req.file.path, (err) => {
        if (err) console.error("Local file cleanup failed:", err);
      });

      res.status(200).json({
        success: true,
        message: "Avatar updated successfully",
        user: existUser,
      });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ============================= //
//     UPDATE USER ADDRESSES     //
// ============================= //
router.put(
  "/update-user-addresses",
  isAuthenticated,
  catchAsyncErrors(async (req, res, next) => {
    try {
      const user = await User.findById(req.user.id);

      const sameTypeAddress = user.addresses.find(
        (address) => address.addressType === req.body.addressType
      );
      if (sameTypeAddress && !req.body._id) {
        return next(
          new ErrorHandler(`${req.body.addressType} already exists`, 400)
        );
      }

      const existsAddress = user.addresses.find(
        (address) => address._id.toString() === req.body._id
      );

      if (existsAddress) {
        Object.assign(existsAddress, req.body);
      } else {
        user.addresses.push(req.body);
      }

      await user.save();

      res.status(200).json({
        success: true,
        user,
      });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ============================= //
//     DELETE USER ADDRESS       //
// ============================= //
router.delete(
  "/delete-user-address/:id",
  isAuthenticated,
  catchAsyncErrors(async (req, res, next) => {
    try {
      const userId = req.user._id || req.user.id;
      const addressId = req.params.id;

      const user = await User.findByIdAndUpdate(
        userId,
        { $pull: { addresses: { _id: addressId } } },
        { new: true }
      );

      return res.status(200).json({ success: true, user });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ============================= //
//     UPDATE USER PASSWORD      //
// ============================= //
router.put(
  "/update-user-password",
  isAuthenticated,
  catchAsyncErrors(async (req, res, next) => {
    try {
      const { oldPassword, newPassword, confirmPassword } = req.body;

      if (!oldPassword || !newPassword || !confirmPassword) {
        return next(
          new ErrorHandler("Please provide all required fields", 400)
        );
      }

      if (newPassword !== confirmPassword) {
        return next(
          new ErrorHandler(
            "New password and confirm password do not match",
            400
          )
        );
      }

      const user = await User.findById(req.user.id).select("+password");
      if (!user) return next(new ErrorHandler("User not found", 404));

      const isPasswordMatch = await user.comparePassword(oldPassword);
      if (!isPasswordMatch) {
        return next(new ErrorHandler("Old password is incorrect", 400));
      }

      if (newPassword.length < 6) {
        return next(
          new ErrorHandler("Password must be at least 6 characters", 400)
        );
      }

      user.password = newPassword;
      await user.save();

      return res.status(200).json({
        success: true,
        message: "Password updated successfully",
      });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// ============================= //
//        FIND USER INFO         //
// ============================= //
router.get(
  "/user-info/:id",
  catchAsyncErrors(async (req, res, next) => {
    const user = await User.findById(req.params.id);
    res.status(200).json({
      success: true,
      user,
    });
  })
);

// ============================= //
//      ADMIN: ALL USERS         //
// ============================= //
router.get(
  "/admin-all-users",
  isAuthenticated,
  isAdmin("Admin"),
  catchAsyncErrors(async (req, res, next) => {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      users,
    });
  })
);

// ============================= //
//      ADMIN: DELETE USER       //
// ============================= //
router.delete(
  "/delete-user/:id",
  isAuthenticated,
  isAdmin("Admin"),
  catchAsyncErrors(async (req, res, next) => {
    try {
      const userExist = await User.findById(req.params.id);
      if (!userExist) {
        return next(new ErrorHandler("User not found with this ID", 404));
      }

      // Delete avatar from Cloudinary if available
      if (userExist.avatar && userExist.avatar.public_id) {
        await cloudinary.uploader.destroy(userExist.avatar.public_id);
      }

      await User.findByIdAndDelete(req.params.id);

      res.status(200).json({
        success: true,
        message: "User deleted successfully!",
      });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

module.exports = router;
