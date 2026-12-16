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


module.exports = createProduct