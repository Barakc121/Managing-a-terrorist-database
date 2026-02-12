import { useState } from "react";
import "./header.css";

function Header({setValue}) {
  // function App() {
    
    
    function handleChange(e) {
        setValue(e.target.value);
    }
  return (
    <div className="header-qontainer">
      <input type="text"          className="parter1"
 placeholder="🔍  Search by Name..."onChange={handleChange} />
      <input type="text" className="parter2" placeholder="Search by Attacks" />
      <input className="parter3" type="text" placeholder="status filter" />
      <input
        type="text"
        className="parter4"
        placeholder=" Find Most Dangerous"
      />

      {/* <input type="text" value={pro.name}onChange={} /> */}
    </div>
  );
}

export default Header;
