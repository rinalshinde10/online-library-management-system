import "./Navbar.css";
import { House } from "lucide-react";
import { FileUser } from "lucide-react";
import { Phone } from "lucide-react";
import { FileQuestionMark } from "lucide-react";

import { Link } from "react-router";


function Navbar() {
    return (
        <div className="navbar"><span className="heading">Online Library</span>
            <Link to="/"   className="menu-item">
                <House className="menu-icon" /> Home</Link>&nbsp; &nbsp;
            <Link to="/about" className={`menu-item ${active == "about" ? "active-menu" : ""}`}>
                <FileUser className="menu-icon" />About</Link>&nbsp; &nbsp;
            <Link to="/contact" className={`menu-item ${active == "contact" ? "active-menu" : ""}`}><Phone className="menu-icon" />Contact</Link>&nbsp; &nbsp;
            <Link to="/our-services" className={`menu-item ${active == "our-services" ? "active-menu" : ""}`}><FileQuestionMark className="menu-icon" />Our Services</Link>
        </div>
    )
}

export default Navbar