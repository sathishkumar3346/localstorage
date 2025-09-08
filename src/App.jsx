import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signin from "./pages/Signin";
import Admin from "./pages/Admin";
import Dealer from "./pages/Dealer";
import User from "./pages/User";
import Cart from "./pages/Cart";
import { getCurrentUser } from "./utils/auth";
import { getCart } from "./utils/cart";

export default function App() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setCartCount(getCart(user.email).length);
    }
  }, []);

  return (
    <>
    <Router>
    {/* <Navbar cartCount={cartCount} /> */}
      <Routes>
        <Route path="/" element={[<Navbar cartCount={cartCount} />,<Home />]} />
        <Route path="/login" element={[ <Navbar/>,<Login setCartCount={setCartCount} />]} />
        <Route path="/signin" element={[<Navbar/>,<Signin />]} />
        <Route path="/admin" element={[<Navbar/> ,<Admin />]} />
        <Route path="/dealer" element={[<Navbar/>, <Dealer />]} />
        <Route path="/user" element={[<Navbar cartCount={cartCount} />,<User setCartCount={setCartCount} />]} />
        <Route path="/cart" element={[<Navbar/>,<Cart setCartCount={setCartCount} />]} />
      </Routes>
    </Router>
    </>
  );
}
