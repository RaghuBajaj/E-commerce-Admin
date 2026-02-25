import { useContext } from "react";
import "./App.css";
import NavBar from "./Components/navBar/NavBar.jsx";
import Login from "./Pages/login/Login";
import Loggedin from "./Components/loggedin/Loggedin.jsx";
import { AdminContext } from "./Context/context.jsx";

function App() {
  const { isLoggedin } = useContext(AdminContext);

  return (
    <>
      <div className="app">
        <NavBar />
        {!isLoggedin && <Login />}
        {isLoggedin && <Loggedin />}
      </div>
    </>
  );
}

export default App;
