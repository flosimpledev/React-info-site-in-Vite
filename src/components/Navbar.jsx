import React from "react"
import img from "../images/react-logo.png" // adjust path depending on folder structure


export default function Navbar() {
    return (
        <nav>
            <img src={img} className="nav--logo" alt="react logo" />
            <div className="nav--title"> 
                <h1>ReactFacts</h1>
                <h2>React Course - Project 1</h2>
            </div>
        </nav>
    )
}