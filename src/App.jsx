
import './App.css'
import { NavLink } from "react-router-dom";
import { Outlet } from "react-router-dom";

function App() {
  
  return (
    <>
      <nav>
         <NavLink to="/">Home</NavLink>
         <NavLink to="/about">About</NavLink>
         <NavLink to="/contact">Contact</NavLink>
      </nav>
      
      <Outlet />
    </>
  );
}

export default App;
