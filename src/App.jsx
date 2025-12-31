import { useState } from 'react'
import { useEffect } from 'react';
import './App.css'

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routes } from "./routes";


function App() {
  const [products, setProducts] = useState([]); // read only to fetch all item at the start
  const [cartItems, setCartItems] = useState([]); // update to show actual item in cart
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


function updateCart(id, amount) {
  setCartItems((prevCart) => {
    const existingItem = prevCart.find((item) => item.id === id);

    if (existingItem) {
      const updatedQuantity = existingItem.quantity + amount;

      if (updatedQuantity <= 0) {
        return prevCart.filter((item) => item.id !== id);
      } else {
        return prevCart.map((item) =>
          item.id === id ? { ...item, quantity: updatedQuantity } : item
        );
      }
    } else if (amount > 0) {
      return [...prevCart, { id: id , quantity: amount }];
    } else {
      return prevCart;
    }
  });
}


  useEffect(() => {
    let isMounted = true;

    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }
        return res.json();
      })
      .then((data) => {
        if (isMounted) {
          setProducts(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      });
  
    return () => {
      isMounted = false;
    };
  }, []); 

  const router = createBrowserRouter(routes(products, cartItems, updateCart));

  return (
    <>
    <RouterProvider router={router} />
    </>
  );
}


export default App
