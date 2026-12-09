
const sendError = require("../utils/errorResponse");
let products = [
  {
    id: 1,
    name: "Laptop",
    price: 1200,
    category: "Electronics"
  },
  {
    id: 2,
    name: "Notebook",
    price: 5,
    category: "Stationery"
  },
  {
    id: 3,
    name: "Headphones",
    price: 50,
    category: "Electronics"
  }
];


const getAllProducts = (req, res) => {
  res.json(products);
};


const getProductById = (req, res) => {
  const id = Number(req.params.id);

  const product = products.find((p) => p.id === id);

  if (!product) {
   return sendError(res, 404, "Product not found");
  }

  res.json(product);
};



const createProduct = (req, res) => {
  const { name, price, category } = req.body;

  const newProduct = {
    id: products.length > 0
      ? Math.max(...products.map((p) => p.id)) + 1
      : 1,
    name,
    price,
    category
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
};


const deleteProduct = (req, res) => {
  const id = Number(req.params.id);

  const productIndex = products.findIndex((p) => p.id === id);

  if (productIndex === -1) {
  return sendError(res, 404, "Product not found");
}

  const deletedProduct = products.splice(productIndex, 1);

  res.json({
    message: "Product deleted successfully",
    product: deletedProduct[0]
  });
};


module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct
};

