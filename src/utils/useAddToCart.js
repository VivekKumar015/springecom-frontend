import { useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AppContext from "../Context/Context";

// One place that decides what happens when someone clicks "Add to Cart".
// Returns a function: addProductToCart(product) -> true if the product was added.
const useAddToCart = () => {
  const { addToCart } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();

  return (product) => {
    const result = addToCart(product);

    if (result === "login") {
      toast.info("Please log in to add items to your cart");
      navigate("/login", { state: { from: location.pathname } });
      return false;
    }

    if (result === "stock") {
      toast.warning(`Only ${product.stockQuantity} in stock`);
      return false;
    }

    return true;
  };
};

export default useAddToCart;