import React from "react";
import { NavLink } from "react-router-dom";

const Nav = () => {
  return (
    <div
      style={{
        backgroundColor: "lightyellow",
        width: "auto",
        height: "30px",
        margin: "30px",
      }}
    >
      <NavLink to="/" style={{ color: "gold" }}>
        {" "}
        home
      </NavLink>
      <NavLink to="/form" style={{ color: "magenta" }}>
        {" "}
        fill up to form{" "}
      </NavLink>
      <NavLink to="/view" style={{ color: "orange" }}>
        {" "}
        view{" "}
      </NavLink>
    </div>
  );
};

export default Nav;
