import Cart from "./components/cart/cart";
import HeroPage from "./components/heroPage/heroPage";
import Shop from "./components/shop/shop";
import Header from "./components/header/header";

const routes = [
  {
    element: <Header />,
    children: [
      {
        path: "/",
        element: <HeroPage />
      },
      {
        path: "shop",
        element: <Shop  />
      },
      {
        path: "cart",
        element: <Cart />
      }
    ]
  }
];

export default routes;
