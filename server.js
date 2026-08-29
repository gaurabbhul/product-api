const express = require("express");
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = 3000;

connectDB();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Product API is running");
});

app.use("/api/products", productRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});