const express = require("express");

const productRouter = express.Router();

const createProduct = require("../controller/productController");


productRouter.post("/createproduct", createProduct);

module.exports = productRouter