const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true, maxlength: 500 },
  },
  { timestamps: true }
);

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 200,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Author",
      required: [true, "Author is required"],
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Category is required"],
    },
    coverImage: {
      type: String,
      required: [true, "Cover image is required"],
    },
    fileUrl: {
      type: String,
      required: [true, "Book PDF file is required"],
    },
    fileSize: {
      type: Number, // bytes
      default: 0,
    },
    pages: {
      type: Number,
      default: 0,
    },
    language: {
      type: String,
      default: "English",
    },
    isbn: {
      type: String,
      default: "",
    },
    publishedYear: {
      type: Number,
    },
    tags: [{ type: String, trim: true }],
    isPremium: {
      type: Boolean,
      default: false,
    },
    views: {
      type: Number,
      default: 0,
    },
    downloads: {
      type: Number,
      default: 0,
    },
    reviews: [reviewSchema],
    ratingAvg: {
      type: Number,
      default: 0,
    },
    ratingCount: {
      type: Number,
      default: 0,
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "published",
    },
  },
  { timestamps: true }
);

bookSchema.index({ title: "text", description: "text", tags: "text" });

// Recalculate rating average whenever reviews change
bookSchema.methods.recalculateRating = function () {
  if (this.reviews.length === 0) {
    this.ratingAvg = 0;
    this.ratingCount = 0;
    return;
  }
  const sum = this.reviews.reduce((acc, r) => acc + r.rating, 0);
  this.ratingAvg = Math.round((sum / this.reviews.length) * 10) / 10;
  this.ratingCount = this.reviews.length;
};

module.exports = mongoose.model("Book", bookSchema);
