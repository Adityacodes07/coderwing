import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";

import { getProducts } from "../services/productService";
import { addToCart } from "../services/cartService";

import { useAuth } from "../context/AuthContext";

const Home = () => {

  const navigate = useNavigate();

  const { logout } = useAuth();

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const response = await getProducts();

      setProducts(response.data.products);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddToCart = async (productId) => {
    try {
      await addToCart({
        productId,
        quantity: 1,
      });

      alert("Product added to cart.");
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="max-w-7xl mx-auto px-5">

        {loading ? (
          <h1 className="text-center text-2xl">
            Loading...
          </h1>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}

          </div>
        )}

        <div className="flex justify-center gap-5 mt-10 pb-10">

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded"
          >
            LOG OUT
          </button>

          <button
            onClick={() => navigate("/cart")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded"
          >
            GO TO CART
          </button>

        </div>

      </div>

    </div>
  );
};

export default Home;