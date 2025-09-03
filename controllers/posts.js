const Post = require("../models/Post");
const Comment = require("../models/Comment");

// Get all posts
module.exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author", "firstName lastName email")
      .sort({ createdAt: -1 });

    res.status(200).json(posts);
  } catch (err) {
    console.error("Error fetching posts:", err); // log the actual error
    res.status(500).json({ error: "Failed to fetch posts" });
  }
};


// Get single post
module.exports.getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("author", "firstName lastName email"); // <-- add this

    if (!post) return res.status(404).json({ message: "Post not found" });

    res.status(200).json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// get user post

module.exports.getUserPosts = (req, res) => {
  Post.find({ author: req.params.userId })
    .then((posts) => res.status(200).send(posts))
    .catch((err) => res.status(500).send({ error: err.message }));
};


// Create a new post
  module.exports.createPost = async (req, res) => {
    try {
      // req.user is available from JWT verify middleware
      const userId = req.user.id;

      const newPost = new Post({
        title: req.body.title,
        content: req.body.content,
        author: userId
      });

      await newPost.save();

      res.status(201).json({
        success: true,
        message: "Post created successfully",
        post: newPost
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };

// Update a post
module.exports.updatePost = async (req, res) => {
  try {
    const updatedPost = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedPost) return res.status(404).json({ message: "Post not found" });
    res.status(200).json(updatedPost);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete a post
module.exports.deletePost = async (req, res) => {
  try {
    const deletedPost = await Post.findByIdAndDelete(req.params.id);
    if (!deletedPost) return res.status(404).json({ message: "Post not found" });
    res.status(200).json({ message: "Post deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// COMMENT

// Get comments for a post
module.exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate("author", "firstName lastName email") // populate user details
      .sort({ createdAt: -1 }); // newest first

    if (!comments || comments.length === 0) {
      return res.status(200).json([]); // return empty array if no comments
    }

    return res.status(200).json(comments);
  } catch (error) {
    console.error("Error fetching comments:", error);
    return res.status(500).json({ error: "Server error" });
  }
};

// Add comment
module.exports.addComment = async (req, res) => {
  try {
    const userId = req.user.id; // comes from verify middleware
    const postId = req.params.postId;

    const newComment = new Comment({
    text: req.body.text,
    author: req.user.id,   // from verify middleware
    post: req.params.postId
    });

    const savedComment = await newComment.save();
    res.status(201).json(savedComment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Admin

// Delete Post
module.exports.deletePostAdmin = async (req, res) => {
  try {
    const postId = req.params.postId;
    const deletedPost = await Post.findByIdAndDelete(postId);

    if (!deletedPost) {
      return res.status(404).json({ success: false, message: "Post not found" });
    }

    res.status(200).json({
      success: true,
      message: "Post deleted successfully",
      deletedPost
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete a comment 
module.exports.deleteComment = async (req, res) => {
  try {
    const commentId = req.params.commentId;

    const deletedComment = await Comment.findByIdAndDelete(commentId);

    if (!deletedComment) {
      return res.status(404).json({ success: false, message: "Comment not found" });
    }

    res.status(200).json({
      success: true,
      message: "Comment deleted successfully",
      deletedComment
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};