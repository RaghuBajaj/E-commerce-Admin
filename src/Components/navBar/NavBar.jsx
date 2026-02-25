import { useContext } from "react";
import { AdminContext } from "../../Context/context.js";

const NavBar = () => {
  const { isLoggedin, navigate } = useContext(AdminContext);
  return (
    <div className="navbar">
      <div className="logo-container">
        <img className="logo" alt="logo" />
      </div>
      <div className="login-container">
        {!isLoggedin && (
          <div className="login" onClick={() => navigate("/login")}>
            Login
          </div>
        )}
        {isLoggedin && (
          <img
            className="user-image"
            alt="admin_image"
            onClick={() => navigate("/profile")}
          />
        )}
      </div>
    </div>
  );
};

export default NavBar;
