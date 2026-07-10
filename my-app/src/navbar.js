import React from "react";
import logo from "./images.png";


export default function Navbar() {
    return (
    <nav className="nav">
        <img src={logo} alt="Not Found" width="40px" />
        <h3>React Facts</h3>
        <h4>React course - Project 1</h4>
    </nav>
    )
}