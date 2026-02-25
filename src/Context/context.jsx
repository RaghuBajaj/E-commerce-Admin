import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

export const AdminContext = createContext({});

const AdminContextProvider = (props) => {
  const [isLoggedin, setIsLoggedin] = useState(false);
  const navigate = useNavigate();

  const value = {
    navigate,
    isLoggedin,
    setIsLoggedin,
  };
  return (
    <AdminContext.Provider value={value}>
      {props.children}
    </AdminContext.Provider>
  );
};

export default AdminContextProvider;
