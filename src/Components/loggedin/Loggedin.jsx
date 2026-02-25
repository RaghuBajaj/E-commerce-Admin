import "./Loggedin.css";
import { Route, Router } from "react-router-dom";
import SideMenu from "../SideMenu/SideMenu.jsx";
import AddProduct from "../../Pages/addProduct/AddProduct.jsx";
import ProductList from "../../Pages/productList/ProductList.jsx";

const Loggedin = () => {
  return (
    <div className="full-Page">
      <div className="side-menu">
        <SideMenu />
      </div>

      <div className="page-area">
        <Router>
          <Route path="/add_product" element={<AddProduct />}></Route>
          <Route path="/product_list" element={<ProductList />}></Route>
        </Router>
      </div>
    </div>
  );
};

export default Loggedin;
