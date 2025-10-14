const express = require("express");
const router = express.Router();
const fs = require("fs");
const cloudinary = require("cloudinary");
const Product = require("../model/product");
const Shop = require("../model/shop");
const Event = require("../model/event");
const { upload } = require("../multer.js");
const ErrorHandler = require("../utils/ErrorHandler.js");
const catchAsyncErrors = require("../middleware/catchAsyncErrors");
const { isSeller, isAuthenticated, isAdmin } = require("../middleware/auth");

// -------------------- CREATE EVENT --------------------
router.post(
  "/create-event",
  upload.array("images"),
  catchAsyncErrors(async (req, res, next) => {
    try {
      const {
        shopId,
        name,
        description,
        category,
        tags,
        originalPrice,
        discountPrice,
        stock,
        start_Date,
        end_Date,
      } = req.body;

      // Validate shop
      const shop = await Shop.findById(shopId);
      if (!shop) {
        return next(new ErrorHandler("Shop ID is invalid!", 400));
      }

      // Upload images to Cloudinary
      const images = [];
      for (const file of req.files) {
        const base64String = file.buffer.toString("base64");
        const dataURI = `data:${file.mimetype};base64,${base64String}`;

        // Upload new avatar
        const result = await cloudinary.uploader.upload(dataURI, {
          folder: "events",
        });
        images.push({
          public_id: result.public_id,
          url: result.secure_url,
        });
      }

      // Create event data
      const eventData = {
        name,
        description,
        category,
        tags,
        originalPrice,
        discountPrice,
        stock,
        start_Date,
        end_Date,
        shopId: shop._id,
        shop,
        images,
      };

      const event = await Event.create(eventData);

      res.status(201).json({
        success: true,
        event,
      });
    } catch (error) {
      return next(new ErrorHandler(error.message, 400));
    }
  })
);

// -------------------- GET ALL EVENTS OF A SHOP --------------------
router.get(
  "/get-all-events/:shopId",
  catchAsyncErrors(async (req, res, next) => {
    try {
      const events = await Event.find({ shopId: req.params.shopId });
      res.status(200).json({
        success: true,
        events,
      });
    } catch (error) {
      return next(new ErrorHandler(error.message, 400));
    }
  })
);

// -------------------- GET ALL EVENTS --------------------
router.get(
  "/get-all-events",
  catchAsyncErrors(async (req, res, next) => {
    try {
      const events = await Event.find();
      res.status(200).json({
        success: true,
        events,
      });
    } catch (error) {
      return next(new ErrorHandler(error.message, 400));
    }
  })
);

// -------------------- DELETE EVENT --------------------
router.delete(
  "/delete-shop-event/:id",
  catchAsyncErrors(async (req, res, next) => {
    try {
      const event = await Event.findById(req.params.id);
      if (!event) {
        return next(new ErrorHandler("Event not found with this ID", 404));
      }

      // Delete images from Cloudinary
      for (const img of event.images) {
        await cloudinary.v2.uploader.destroy(img.public_id);
      }

      await event.deleteOne();

      res.status(200).json({
        success: true,
        message: "Event and associated images deleted successfully!",
      });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

// -------------------- GET ALL EVENTS (ADMIN) --------------------
router.get(
  "/admin-all-events",
  isAuthenticated,
  isAdmin("Admin"),
  catchAsyncErrors(async (req, res, next) => {
    try {
      const events = await Event.find().sort({ createdAt: -1 });
      res.status(200).json({
        success: true,
        events,
      });
    } catch (error) {
      return next(new ErrorHandler(error.message, 500));
    }
  })
);

module.exports = router;
