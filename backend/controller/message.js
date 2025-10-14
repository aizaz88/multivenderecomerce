const Messages = require("../model/messages");
const catchAsyncErrors = require("../middleware/catchAsyncErrors");
const ErrorHandler = require("../utils/ErrorHandler");
const express = require("express");
const { isSeller } = require("../middleware/auth");
const { upload } = require("../multer");
const { v2: cloudinary } = require("cloudinary");
const router = express.Router();

// Create new Message
router.post(
  "/create-new-message",
  upload.single("images"),
  catchAsyncErrors(async (req, res, next) => {
    try {
      const messageData = req.body;
      let imageUrl;

      // Upload image to Cloudinary if provided
      if (req.file) {
        const base64String = req.file.buffer.toString("base64");
        const dataURI = `data:${req.file.mimetype};base64,${base64String}`;

        // Upload new avatar
        const result = await cloudinary.uploader.upload(dataURI, {
          folder: "message",
        });
        imageUrl = result.secure_url;
      }

      const message = await Messages.create({
        conversationId: messageData.conversationId,
        sender: messageData.sender,
        text: messageData.text,
        images: imageUrl || undefined,
      });

      res.status(201).json({
        success: true,
        message,
      });
    } catch (error) {
      return next(
        new ErrorHandler(error.message || "Message upload failed", 500)
      );
    }
  })
);

// Get all messages for a conversation
router.get(
  "/get-all-messages/:id",
  catchAsyncErrors(async (req, res, next) => {
    try {
      const messages = await Messages.find({
        conversationId: req.params.id,
      }).sort({
        createdAt: 1,
      });

      res.status(200).json({
        success: true,
        messages,
      });
    } catch (error) {
      return next(
        new ErrorHandler(error.message || "Failed to fetch messages", 500)
      );
    }
  })
);

module.exports = router;
