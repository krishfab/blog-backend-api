const express = require("express");
const router = express.Router();
const postController = require("../controllers/posts");
const { verify, verifyAdmin } = require("../auth");

// USER CRUD (posts)
router.get("/", postController.getAllPosts);
router.get("/getpost/:id", postController.getPost);
router.post("/addPost", verify, postController.createPost);
router.put("/updatePost/:id", verify, postController.updatePost);
router.delete("/deletePost/:id", verify, postController.deletePost);
router.get("/user/:userId", verify, postController.getUserPosts);

// COMMENTS on Posts
router.get("/:postId/comments", postController.getComments);
router.post("/:postId/addComment", verify, postController.addComment); 

// ADMIN actions
router.delete("/admin/deletePost/:postId", verify, verifyAdmin, postController.deletePostAdmin);
router.delete("/admin/deleteComment/:commentId", verify, verifyAdmin, postController.deleteComment);

module.exports = router;
