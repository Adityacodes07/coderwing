import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getCart, removeCartItem } from "../services/cartService";

const Cart = () => {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
    try {
      const response = await getCart();

      setCart(response.data.cart);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleRemove = async (id) => {
    try {
      await removeCartItem(id);

      setCart((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  if (loading) {
    return (
      <h1 className="text-center mt-20 text-2xl">
        Loading...
      </h1>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="bg-sky-100 py-5 shadow">
        <h1 className="text-center text-4xl font-bold text-blue-900">
          MY CART
        </h1>
      </div>

      <div className="max-w-6xl mx-auto p-6">

        {cart.length === 0 ? (
          <div className="text-center mt-10">

            <h2 className="text-2xl font-semibold">
              Cart is Empty
            </h2>

            <button
              onClick={() => navigate("/")}
              className="mt-5 bg-blue-600 text-white px-5 py-2 rounded"
            >
              Continue Shopping
            </button>

          </div>
        ) : (
          <>
            <div className="grid gap-5">

              {cart.map((item) => (
                <div
                  key={item._id}
                  className="bg-white rounded shadow flex items-center p-4 gap-5"
                >

                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-32 h-32 object-cover rounded"
                  />

                  <div className="flex-1">

                    <h2 className="text-xl font-semibold">
                      {item.product.title}
                    </h2>

                    <p className="mt-2">
                      Price: ₹ {item.product.price}
                    </p>

                    <p>
                      Quantity: {item.quantity}
                    </p>

                  </div>

                  <button
                    onClick={() => handleRemove(item._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                  >
                    Remove
                  </button>

                </div>
              ))}

            </div>

            <div className="mt-10 bg-white shadow rounded p-5 flex justify-between items-center">

              <h2 className="text-2xl font-bold">
                Total: ₹ {totalPrice}
              </h2>

              <button
                onClick={() => navigate("/")}
                className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded"
              >
                Continue Shopping
              </button>

            </div>
          </>
        )}

      </div>

    </div>
  );
};

export default Cart;