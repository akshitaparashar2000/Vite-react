import React from "react";
import { createBrowserRouter } from "react-router-dom";
import { NavLink } from "react-router-dom";

import { Link } from "react-router-dom";
const Navbar = ()=>{


    return (
        <>
         
          <div>
            <nav>
            {/* <Link to="/"><li>Home</li></Link>
            <Link to="/login"><li>Login</li></Link> */}
            <NavLink className={(e)=>{return e.isActive ? "red" : " "}} to='/login'>Login</NavLink>
            </nav>

          </div>
        </>
      

    )
}
export default Navbar;