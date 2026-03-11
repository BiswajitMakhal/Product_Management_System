const mongoose = require("mongoose");
const createSlug = require("../middleware/category.slug.middleware");

const Schema = mongoose.Schema;

const categorySchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      unique: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

categorySchema.pre("save", createSlug);

module.exports = mongoose.model("Category", categorySchema);
