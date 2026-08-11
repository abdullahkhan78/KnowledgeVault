const mongoose = require("mongoose");
const slugify = require("slugify");

const authorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Author name is required"],
      unique: true,
      trim: true,
      maxlength: 100,
    },
    slug: {
      type: String,
      unique: true,
    },
    bio: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },
    photo: {
      type: String,
      default: "",
    },
    nationality: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

authorSchema.pre("save", function (next) {
  if (this.isModified("name")) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model("Author", authorSchema);
