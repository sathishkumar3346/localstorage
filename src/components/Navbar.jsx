import { Link } from "react-router-dom";
import { getCurrentUser, logoutUser } from "../utils/auth";
import { useState, useEffect } from "react";

export default function Navbar({ cartCount }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);
  console.log(user);
  

  const handleLogout = () => {
    logoutUser();
    window.location.href = "/";
  };

  return (
    <nav
      className="p-3 text-white d-flex justify-content-between"
      style={{ backgroundColor:"lightsteelblue" }}
    >
      <div>
        <Link to="/" style={{ textDecoration: "none", color: "white" }}>
          Home
        </Link>
      </div>
      <div className="d-flex gap-3">
        {!user && (
          <>
            <Link to="/login" style={{ textDecoration: "none", color: "white" }}>
              Login
            </Link>
            <Link to="/signin" style={{ textDecoration: "none", color: "white" }}>
              Signin
            </Link>
          </>
        )}
        {user && (
          <>
            {user.role === "Admin" && (
              <Link to="/admin" style={{ textDecoration: "none", color: "white" }}>
                Admin
              </Link>
            )}
            {user.role === "Dealer" && (
              <Link to="/Dealer" style={{ textDecoration: "none", color: "white" }}>
                Dealer-{user.username}
              </Link>
            )}
            {user.role === "User" && (
              <>
                <Link to="/user" style={{ textDecoration: "none", color: "white" }}>
                  User
                </Link>
                <Link to="/cart" style={{ textDecoration: "none", color: "white" }}>
                  🛒 {cartCount}
                </Link>
              </>
            )}
            <button className="btn btn-sm btn-danger" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
