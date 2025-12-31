import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import Home from "./Home";
import Shop from "./Shop";
import Cart from "./Cart";

export const routes = (products, cartItems, updateCart) => [
  {
    path: "/",
    element: (
      <>
        <NavBar cartCount={cartItems.length} />
        <Outlet />
      </>
    ),
    children: [
      {
        index: true,
        element: <Home/>,
      },
      {
        path: "shop",
        element: (
          <Shop
            products={products}
            updateCart={updateCart}
          />
        ),
      },
      {
        path: "cart",
        element: (
          <Cart
            products={products}
            cartItems={cartItems}
            updateCart={updateCart}
          />
        ),
      },
    ],
  },
];
