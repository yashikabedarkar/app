import React from "react";
import {NavLink} from 'react';

const Navbar = () => {
  return (
    <div>
      <nav>
      <NavLink className ={(e) =>{return e.isActive?"red":""}} to ='/'><li>Home</li></NavLink>
      <NavLink className ={(e) =>{return e.isActive?"red":""}} to ='/about'><li>About</li></NavLink>
      <NavLink className ={(e) =>{return e.isActive?"red":""}} to ='/contact'><li>Contact</li></NavLink>
      <NavLink className ={(e) =>{return e.isActive?"red":""}} to ='/login'><li>Login</li></NavLink>
          
      </nav>
    </div>
  );
};

export default Navbar;

{/* <a href="/">
  <li>Home</li>
</a>
<a href="/about">
<li>About</li>
</a>
<a href="/contact">
<li>Contact</li>
</a>
<a href="/login">
<li>login</li>
</a> */}

{/* <Link to="/">
  <li>Home</li>
</Link>
<Link to="/about">
  <li>About</li>
  </Link>
<Link to="/contact">
  <li>Contact</li>
</Link>
{ <Link to="/login">
  <li>login</li>
  </Link> } */}
  {/* <NavLink classame={(e) => { return e.isActive ? "red" : ""}} to="/"><li>Home</li></NavLink>
  <NavLink
    classname={(e) => {
      return e.isActive ? "red" : "";
    }}
    to="/contact"
    >
    <li>Contact</li>
  </NavLink>
  <NavLink
    classname={(e) => {
      return e.isActive ? "red" : "";
    }}
    to="/about"
    >
    <li>About</li>
  </NavLink>
  <NavLink
    classname={(e) => {
      return e.isActive ? "red" : "";
    }}
    to="/login"
  >
    <li>Login</li>
  </NavLink> */}