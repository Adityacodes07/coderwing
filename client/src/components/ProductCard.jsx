const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded shadow hover:shadow-lg transition duration-300 overflow-hidden">

      <img
        src={product.image}
        alt={product.title}
        className="w-full h-44 object-cover"
      />

      <div className="p-4">

        <h2 className="text-lg font-semibold mb-2">
          {product.title}
        </h2>

        <p className="text-gray-700 mb-4">
          Price: ₹ {product.price}
        </p>

        <button
          onClick={() => onAddToCart(product._id)}
          className="bg-sky-200 hover:bg-sky-300 text-gray-800 text-sm px-4 py-2 rounded"
        >
          ADD TO CART
        </button>

      </div>

    </div>
  );
};

export default ProductCard;