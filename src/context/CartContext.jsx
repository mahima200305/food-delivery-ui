import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const CART_STORAGE_KEY = "zest-delivery-cart";
const ORDER_STORAGE_KEY = "zest-delivery-last-order";

function readStorage(key, fallback) {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const storedValue = window.localStorage.getItem(key);
    return storedValue ? JSON.parse(storedValue) : fallback;
  } catch {
    return fallback;
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => readStorage(CART_STORAGE_KEY, []));
  const [lastOrder, setLastOrder] = useState(() => readStorage(ORDER_STORAGE_KEY, null));

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(lastOrder));
  }, [lastOrder]);

  const addItem = (item, restaurant) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((cartItem) => cartItem.id === item.id);

      if (existingItem) {
        return currentItems.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [
        ...currentItems,
        {
          id: item.id,
          name: item.name,
          price: item.price,
          image: item.image,
          quantity: 1,
          restaurantId: restaurant.id,
          restaurantName: restaurant.name,
        },
      ];
    });
  };

  const increaseQuantity = (itemId) => {
    setCartItems((currentItems) =>
      currentItems.map((cartItem) =>
        cartItem.id === itemId
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      )
    );
  };

  const decreaseQuantity = (itemId) => {
    setCartItems((currentItems) =>
      currentItems
        .map((cartItem) =>
          cartItem.id === itemId
            ? { ...cartItem, quantity: cartItem.quantity - 1 }
            : cartItem
        )
        .filter((cartItem) => cartItem.quantity > 0)
    );
  };

  const removeItem = (itemId) => {
    setCartItems((currentItems) => currentItems.filter((cartItem) => cartItem.id !== itemId));
  };

  const getItemQuantity = (itemId) =>
    cartItems.find((cartItem) => cartItem.id === itemId)?.quantity || 0;

  const clearCart = () => {
    setCartItems([]);
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const deliveryFee = cartItems.length > 0 ? 49 : 0;
  const taxes = cartItems.length > 0 ? Math.round(subtotal * 0.05) : 0;
  const total = subtotal + deliveryFee + taxes;
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const createOrder = ({ address, paymentMethod }) => {
    const order = {
      id: `FD-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
      address,
      paymentMethod,
      items: cartItems,
      subtotal,
      deliveryFee,
      taxes,
      total,
    };

    setLastOrder(order);
    clearCart();
    return order;
  };

  const value = useMemo(
    () => ({
      cartItems,
      lastOrder,
      subtotal,
      deliveryFee,
      taxes,
      total,
      cartCount,
      addItem,
      increaseQuantity,
      decreaseQuantity,
      removeItem,
      getItemQuantity,
      clearCart,
      createOrder,
    }),
    [cartItems, cartCount, deliveryFee, lastOrder, subtotal, taxes, total]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
