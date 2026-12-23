const express = require("express");
const productRoutes = require("./routes/productRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Product CRUD API is running" });
});

app.use("/products", productRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
