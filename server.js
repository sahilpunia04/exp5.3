const express = require("express");
require("dotenv").config();
const connectDB = require("./config/db");

connectDB();

const app = express();

app.use(express.json());

const productRoutes = require("./routes/productRoutes");

app.use("/api", productRoutes);

app.get("/", (req, res) => {
  res.send("E-commerce Catalog API is running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});