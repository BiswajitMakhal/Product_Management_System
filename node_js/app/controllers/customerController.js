const Product = require("../models/product");
const Category = require("../models/category");
const StatusCode = require('../helper/statusCode');

class CustomerController {
  getHomePage = async (req, res) => {
    let query = { isDeleted: false };

    if (req.query.search) {
      query.$or = [
        { name: { $regex: req.query.search, $options: "i" } },
        { description: { $regex: req.query.search, $options: "i" } },
      ];
    }

    if (req.query.category) {
      query.category = req.query.category;
    }

    const products = await Product.find(query).populate("category");
    const categories = await Category.find({ isDeleted: false });

    res.render("customer/index", {
      products,
      categories,
      searchQuery: req.query.search,
    });
  };

  getProductDetail = async (req, res) => {
    try {
      const product = await Product.findOne({
        slug: req.params.slug,
        isDeleted: false,
      }).populate("category");

      if (!product) {
        return res.status(StatusCode.NOT_FOUND).send("Product not found");
      }

      res.render("customer/product", { product });
    } catch (err) {
      res.status(StatusCode.SERVER_ERROR).send("Server Error");
    }
  };
}

module.exports = new CustomerController();
