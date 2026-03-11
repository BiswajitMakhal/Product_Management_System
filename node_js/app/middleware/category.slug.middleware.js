const slugify = require("slugify");

const createSlug = function () {
  if (this.name && this.isModified("name")) {
    this.slug = slugify(this.name, {
      lower: true,
      strict: true,
    });
  }
};

module.exports = createSlug;
