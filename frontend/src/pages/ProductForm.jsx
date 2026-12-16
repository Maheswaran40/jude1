import { useState } from "react";
import axios from "axios";

const API = "http://localhost:3000/api/createproduct";

function ProductForm() {

    const [productName, setProductName] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);

    // IMAGE INPUT
    const handleImage = (e) => {
        setImage(e.target.files[0]);
    };

    // CONVERT IMAGE TO BASE64
    const convertToBase64 = (file) => {
        return new Promise((resolve, reject) => {

            const reader = new FileReader();

            reader.readAsDataURL(file);

            reader.onload = () => resolve(reader.result);

            reader.onerror = reject;

        });
    };

    // CREATE PRODUCT
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const imageData = await convertToBase64(image);

            const productData = {
                productName,
                price,
                description,
                image: imageData
            };

            const response = await axios.post(API, productData);

            console.log(response.data);

            alert("Product added successfully");

            setProductName("");
            setPrice("");
            setDescription("");
            setImage(null);

            e.target.reset();

        } catch (error) {
            console.log(error);
            alert("Product creation failed");
        }
    };

    return (
        <div>

            <h2>Add Product</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Product Name"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />

                <input
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                    required
                />

                <button type="submit">
                    Add Product
                </button>

            </form>

        </div>
    );
}

export default ProductForm;