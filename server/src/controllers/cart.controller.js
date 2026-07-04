import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import asyncHandler from "../middleware/asyncHandler.js";

// Add Product to Cart
export const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;

  if (!productId) {
    return res.status(400).json({
      success: false,
      message: "Product ID is required.",
    });
  }

  const product = await Product.findById(productId);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found.",
    });
  }

  let cartItem = await Cart.findOne({
    user: req.user._id,
    product: productId,
  });

  if (cartItem) {
    cartItem.quantity += quantity || 1;
    await cartItem.save();
  } else {
    cartItem = await Cart.create({
      user: req.user._id,
      product: productId,
      quantity: quantity || 1,
    });
  }

  res.status(200).json({
    success: true,
    message: "Product added to cart.",
    cartItem,
  });
});

// Get User Cart
export const getCart = asyncHandler(async (req, res) => {
  const cart = await Cart.find({
    user: req.user._id,
  }).populate("product");

  res.status(200).json({
    success: true,
    count: cart.length,
    cart,
  });
});

// Remove Cart Item
export const removeFromCart = asyncHandler(async (req, res) => {
  const cartItem = await Cart.findById(req.params.id);

  if (!cartItem) {
    return res.status(404).json({
      success: false,
      message: "Cart item not found.",
    });
  }

  await Cart.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: "Item removed successfully.",
  });
});