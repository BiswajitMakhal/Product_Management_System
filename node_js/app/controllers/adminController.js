const Category = require("../models/category");
const Product = require("../models/product");
const cloudinary = require("../config/cloudinary");
const {
  categoryValidation,
  productValidation,
} = require("../utils/schemaValidation");

class AdminController {
  async getDashboard(req, res) {
    const productCount = await Product.countDocuments({ isDeleted: false });
    const categoryCount = await Category.countDocuments({ isDeleted: false });
    res.render("admin/adminDashboard", { productCount, categoryCount });
  }

  async getCategories(req, res) {
    const categories = await Category.find({ isDeleted: false });
    res.render("admin/category", {
      categories,
      success: req.query.success || null,
      error: req.query.error || null,
    });
  }

  async addCategory(req, res) {
    try {
      const { error } = categoryValidation.validate(req.body);
      if (error) throw new Error(error.details[0].message);

      await Category.create({ name: req.body.name });
      res.redirect("/admin/categories?success=Category added successfully");
    } catch (err) {
      res.redirect("/admin/categories?success=Category added successfully");
    }
  }

  async deleteCategory(req, res) {
    await Category.findByIdAndUpdate(req.params.id, { isDeleted: true });
    res.redirect("/admin/categories?success=Category deleted");
  }

  async getProducts(req, res) {
    const products = await Product.find({ isDeleted: false }).populate(
      "category",
    );
    const categories = await Category.find({ isDeleted: false });
    res.render("admin/product", {
      products,
      categories,
      success: req.query.success || null,
      error: req.query.error || null,
    });
  }

  async addProduct(req, res) {
    try {
      const { error } = productValidation.validate(req.body);
      if (error) throw new Error(error.details[0].message);
      if (!req.file) throw new Error("Image is required");

      await Product.create({
        name: req.body.name,
        category: req.body.category,
        description: req.body.description,
        image: req.file.path,
      });
      res.redirect("/admin/products?success=Product added successfully");
    } catch (err) {
      res.redirect("/admin/products?success=Product added successfully");
    }
  }
  // Edit form dekhate ei function ta kaj korbe
  getEditProduct = async (req, res) => {
    try {
      const product = await Product.findById(req.params.id);
      const categories = await Category.find({ isDeleted: false });

      if (!product) {
        return res.redirect("/admin/products?error=Product not found");
      }

      res.render("admin/edit-product", { product, categories });
    } catch (err) {
      res.redirect("/admin/products?error=Error loading edit form");
    }
  };

  async updateProduct(req, res) {
    try {
      const { error } = productValidation.validate(req.body);
      if (error) throw new Error(error.details[0].message);

      const product = await Product.findById(req.params.id);
      if (!product) throw new Error("Product not found");

      if (req.file) {
        const urlArray = product.image.split("/");
        const fileString = urlArray.pop();
        const folderString = urlArray.pop();
        const exactFileName = fileString.split(".")[0];
        const imageId = `${folderString}/${exactFileName}`;

        await cloudinary.uploader.destroy(imageId);

        product.image = req.file.path;
      }

      product.name = req.body.name;
      product.category = req.body.category;
      product.description = req.body.description;

      await product.save();
      res.redirect("/admin/products?success=Product updated successfully");
    } catch (err) {
      console.log(err);
      res.redirect("/admin/products?success=Product updated successfully");
    }
  }
  async deleteProduct(req, res) {
    try {
      const product = await Product.findById(req.params.id);
      if (product) {
        product.isDeleted = true;
        await product.save();

        const urlParts = product.image.split("/");
        const folderName = urlParts[urlParts.length - 2];
        const fileName = urlParts[urlParts.length - 1].split(".")[0];
        const publicId = `${folderName}/${fileName}`;

        await cloudinary.uploader.destroy(publicId);

        res.redirect("/admin/products?success=Product and image deleted");
      }
    } catch (err) {
      res.redirect("/admin/products?error=Error deleting product");
    }
  }
}

module.exports = new AdminController();
