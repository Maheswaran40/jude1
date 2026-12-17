
import { useEffect, useState } from "react";
import axios from "axios";

const API = "https://jude1.onrender.com/api";

function App() {

    const [products, setProducts] = useState([]);

    const [productName, setProductName] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");

    const [image, setImage] = useState(null);
    const [editId, setEditId] = useState(null);

    // GET PRODUCTS
    const getProducts = async () => {
        try {
            const response = await axios.get(`${API}/getproduct`);
            setProducts(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getProducts();
    }, []);

    // IMAGE VALIDATION
    const handleImage = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select an image");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Image size must be below 5MB");
            e.target.value = "";
            return;
        }

        setImage(file);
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

    // CREATE / UPDATE PRODUCT
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            let imageData = null;

            if (image) {
                imageData = await convertToBase64(image);
            }

            const productData = {
                productName,
                price,
                description
            };

            if (imageData) {
                productData.image = imageData;
            }

            if (editId) {
                await axios.put(
                    `${API}/update/${editId}`,
                    productData
                );

                alert("Product updated successfully");

            } else {
                if (!imageData) {
                    alert("Please select an image");
                    return;
                }

                await axios.post(
                    `${API}/createproduct`,
                    productData
                );

                alert("Product added successfully");
            }

            setProductName("");
            setPrice("");
            setDescription("");
            setImage(null);
            setEditId(null);

            e.target.reset();

            getProducts();

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    // EDIT PRODUCT
    const handleEdit = (product) => {
        setEditId(product._id);
        setProductName(product.productName);
        setPrice(product.price);
        setDescription(product.description);
        setImage(null);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // DELETE PRODUCT
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete?")) {
            return;
        }

        try {
            await axios.delete(`${API}/delete/${id}`);

            alert("Product deleted successfully");

            getProducts();

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="bg-light min-vh-100 py-5">

            <div className="container">

                {/* HEADER */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h2 className="fw-bold mb-1">Product Management</h2>
                        <p className="text-secondary mb-0">
                            Manage your products easily
                        </p>
                    </div>

                    <span className="badge bg-primary fs-6">
                        {products.length} Products
                    </span>
                </div>


                {/* PRODUCT FORM */}
                <div className="card border-0 shadow-sm mb-5">

                    <div className="card-header bg-white py-3">
                        <h5 className="mb-0 fw-semibold">
                            {editId ? "Update Product" : "Add New Product"}
                        </h5>
                    </div>

                    <div className="card-body p-4">

                        <form onSubmit={handleSubmit}>

                            <div className="row">

                                <div className="col-md-6 mb-3">
                                    <label className="form-label fw-semibold">
                                        Product Name
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter product name"
                                        value={productName}
                                        onChange={(e) => setProductName(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label fw-semibold">
                                        Price
                                    </label>

                                    <input
                                        type="number"
                                        className="form-control"
                                        placeholder="Enter price"
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="col-12 mb-3">
                                    <label className="form-label fw-semibold">
                                        Description
                                    </label>

                                    <textarea
                                        className="form-control"
                                        rows="3"
                                        placeholder="Enter product description"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="col-12 mb-4">
                                    <label className="form-label fw-semibold">
                                        Product Image
                                    </label>

                                    <input
                                        type="file"
                                        className="form-control"
                                        accept="image/jpeg,image/png,image/webp"
                                        onChange={handleImage}
                                        required={!editId}
                                    />

                                    <small className="text-secondary">
                                        Maximum image size: 5MB
                                    </small>
                                </div>

                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary px-4"
                            >
                                {editId ? "Update Product" : "Add Product"}
                            </button>

                            {editId && (
                                <button
                                    type="button"
                                    className="btn btn-outline-secondary ms-2"
                                    onClick={() => {
                                        setEditId(null);
                                        setProductName("");
                                        setPrice("");
                                        setDescription("");
                                        setImage(null);
                                    }}
                                >
                                    Cancel
                                </button>
                            )}

                        </form>

                    </div>
                </div>


                {/* PRODUCT LIST */}
                <div className="mb-3">
                    <h4 className="fw-bold">All Products</h4>
                    <p className="text-secondary">
                        View and manage your products
                    </p>
                </div>

                <div className="row g-4">

                    {products.length === 0 ? (

                        <div className="col-12">
                            <div className="card border-0 shadow-sm text-center p-5">
                                <h5>No Products Found</h5>
                                <p className="text-secondary mb-0">
                                    Add your first product using the form above.
                                </p>
                            </div>
                        </div>

                    ) : (

                        products.map((item) => (

                            <div className="col-sm-6 col-lg-4 col-xl-3" key={item._id}>

                                <div className="card h-100 border-0 shadow-sm">

                                    <img
                                        src={item.image}
                                        alt={item.productName}
                                        className="card-img-top"
                                        style={{
                                            height: "200px",
                                            objectFit: "cover"
                                        }}
                                    />

                                    <div className="card-body">

                                        <h5 className="card-title fw-bold">
                                            {item.productName}
                                        </h5>

                                        <h5 className="text-primary fw-bold">
                                            ₹{item.price}
                                        </h5>

                                        <p className="card-text text-secondary">
                                            {item.description}
                                        </p>

                                    </div>

                                    <div className="card-footer bg-white border-0 pb-3">

                                        <div className="d-flex gap-2">

                                            <button
                                                className="btn btn-outline-primary btn-sm flex-fill"
                                                onClick={() => handleEdit(item)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="btn btn-outline-danger btn-sm flex-fill"
                                                onClick={() => handleDelete(item._id)}
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        ))

                    )}

                </div>

            </div>

        </div>
    );
}

export default App;
