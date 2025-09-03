const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  image: {
    type: String,
    default: "https://res.cloudinary.com/dcsinarma/image/upload/v1756482271/Fab_Blog_yojmsp.png"
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // must match your User model name
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Post", postSchema);

