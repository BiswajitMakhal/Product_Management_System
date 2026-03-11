const Joi = require("joi");

const categoryValidation = Joi.object({
  name: Joi.string().required(),
});

const productValidation = Joi.object({
  name: Joi.string().required(),
  category: Joi.string().required(),
  description: Joi.string().required(),
});

module.exports = {
  categoryValidation,
  productValidation,
};
