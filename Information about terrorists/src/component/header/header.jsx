import React from "react";
import "./header.css";

function Header() {
  return (
    <div className="header-qontainer">
      <input
        className="parter1"
        type="text"
        placeholder="🔍  Search by Name..."
      />
      <input type="text" className="parter2" placeholder="Search by Attacks" />
      <input className="parter3" type="text" placeholder="status filter" />
      <input
        type="text"
        className="parter4"
        placeholder=" Find Most Dangerous"
      />
    </div>
  );
}

export default Header;
