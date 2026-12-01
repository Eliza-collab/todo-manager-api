
const sendError = require("../utils/errorResponse");
const validateProduct = (req, res, next) => {
  const { name, price, category } = req.body;

  // Check required fields
  if (
    name === undefined ||
    price === undefined ||
    category === undefined
  ) {
    return sendError(res, 400, "Name, price, and category are required");
  }

  // Check valid values
  if (
    typeof name !== "string" ||
    name.trim() === "" ||
    typeof category !== "string" ||
    category.trim() === "" ||
    typeof price !== "number" ||
    price <= 0
  ) {
    return sendError(
  res,
  400,
  "Name and category must be text, and price must be a positive number"
);
  }

  next();
};

module.exports = validateProduct;
