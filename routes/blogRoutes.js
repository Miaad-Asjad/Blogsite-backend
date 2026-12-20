
import express from "express";

import {
  getAllBlogs,
  createBlog,
  getComments,
  addComment,
  updateComment,
  getBlogById,
  getBlogsByUser,
  getBlogsByCategorySlug,
  deleteBlog,
  updateBlog,
} from "../controllers/blogController.js";

import authenticate from "../middleware/authenticate.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

// Get all blogs
router.get("/", getAllBlogs);

// Create blog
router.post(
  "/",
  authenticate,
  upload.single("image"),
  (req, res, next) => {
    const { title, description, category } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({
        message: "Title, description, and category are required.",
      });
    }

    next();
  },
  createBlog
);

// TinyMCE image upload
router.post(
  "/upload-image",
  upload.single("file"),
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({
        message: "No image uploaded",
      });
    }

    res.status(200).json({
      location: req.file.path,
    });
  }
);

// Get blogs by category
router.get("/category/:slug", getBlogsByCategorySlug);

// Get blogs by user
router.get("/user/:userId", getBlogsByUser);

// Get blog details
router.get("/:id", getBlogById);

// Comments
router.get("/:id/comments", getComments);
router.post("/:id/comments", authenticate, addComment);
router.put("/:id/comments/:commentId", authenticate, updateComment);

// Update blog
router.put(
  "/:id",
  authenticate,
  upload.single("image"),
  updateBlog
);

// Delete blog
router.delete("/:id", authenticate, deleteBlog);

export default router;
