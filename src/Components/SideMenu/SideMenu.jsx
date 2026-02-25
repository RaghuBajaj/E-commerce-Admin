import { useContext } from "react";
import { AdminContext } from "../../Context/context.js";

const SideMenu = () => {
  const { navigate } = useContext(AdminContext);
  return (
    <>
      <div className="">
        <div className="" onClick={() => navigate("/add_product")}>
          <img src="" className="" alt="cart_image" />
          <p className="">Add Product</p>
        </div>
        <div className="" onClick={() => navigate("/product_list")}>
          <img src="" className="" alt="file_image" />
          <p className="">Product List</p>
        </div>
      </div>
    </>
  );
};

export default SideMenu;
