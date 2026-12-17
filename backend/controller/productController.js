const Product = require("../model/product");
const cloudinary = require("../config/cloudnary");


async function createProduct(req, res) {

    let uploadedImage;

    try {
        const { productName, price, description, image } = req.body;

        if (!productName || price === undefined || !description || !image) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!image.startsWith("data:image/")) {
            return res.status(400).json({
                message: "Invalid image format"
            });
        }

        // Upload image to Cloudinary
        uploadedImage = await cloudinary.uploader.upload(image, {
            folder: "product-crud",
            resource_type: "image"
        });

        // Save product in MongoDB
        const product = await Product.create({
            productName,
            price,
            description,
            image: uploadedImage.secure_url,
            publicId: uploadedImage.public_id
        });


        res.status(201).json({
            message: "Product created successfully",
            product
        });
    }
    catch (err) {
        if (uploadedImage) {
            await cloudinary.uploader.destroy(uploadedImage.public_id)
                .catch(() => { });
        }

        res.status(500).json({
            message: error.message
        });
    }

}


// GET ALL PRODUCTS
const getProducts = async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });

        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// update
const updateProduct = async (req, res) => {
    let uploadedImage;

    try {
        const { id } = req.params;

        const { productName, price, description, image } = req.body;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Update normal fields
        product.productName = productName ?? product.productName;
        product.price = price ?? product.price;
        product.description = description ?? product.description;

        // If a new image is selected
        if (image) {

            if (!image.startsWith("data:image/")) {
                return res.status(400).json({
                    message: "Invalid image format"
                });
            }

            uploadedImage = await cloudinary.uploader.upload(image, {
                folder: "product-crud",
                resource_type: "image"
            });

            const oldPublicId = product.publicId;

            product.image = uploadedImage.secure_url;
            product.publicId = uploadedImage.public_id;

            await product.save();

            // Delete old image after successful database update
            await cloudinary.uploader.destroy(oldPublicId)
                .catch((error) => {
                    console.log("Old image cleanup failed:", error.message);
                });

        } else {
            await product.save();
        }

        res.status(200).json({
            message: "Product updated successfully",
            product
        });

    } catch (error) {

        // Clean up new image if update fails
        if (uploadedImage) {
            await cloudinary.uploader.destroy(uploadedImage.public_id)
                .catch(() => {});
        }

        res.status(500).json({
            message: error.message
        });
    }
};



// DELETE PRODUCT
const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Delete product from MongoDB
        await Product.findByIdAndDelete(id);

        // Delete image from Cloudinary
        await cloudinary.uploader.destroy(product.publicId);

        res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



module.exports = {createProduct,getProducts,updateProduct,deleteProduct}