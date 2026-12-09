
const express = require("express");
const productRoutes = require("./routes/productRoutes");
const logger = require("./middleware/logger");

const app = express();
const PORT = 3000;

app.use(express.json());

// Logging middleware
app.use(logger);

// Product routes
app.use("/products", productRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Product API is running!" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
