const express = require("express");

const productRouter = express.Router();

const {createProduct,getProducts,updateProduct,deleteProduct} = require("../controller/productController");


productRouter.post("/createproduct", createProduct);
productRouter.get("/getproduct", getProducts);
productRouter.put("/update/:id", updateProduct);
productRouter.delete("/delete/:id", deleteProduct);

module.exports = productRouter