const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(express.json());

const productRoutes = require("./routes/productRoutes");

app.use("/api", productRoutes);

app.listen(process.env.PORT || 5000, () => {
  console.log("Server running on port 5000");
});