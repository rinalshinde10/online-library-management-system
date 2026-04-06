import "./Navbar.css";
import { House, FileUser, Phone, FileQuestionMark } from "lucide-react";

import { Link } from "react-router-dom";


const NavConfig = [
    {
        name: "home",
        icon: <House className="menu-icon"  />,
        title: "Home",
        path: "/",
    },
     {
        name: "about",
        icon: <FileUser className="menu-icon"  />,
        title: "About",
        path: "/about",
    },
     {
        name: "contact",
        icon: <Phone className="menu-icon"  />,
        title: "Contact",
        path: "/contact",
    },
     {
        name: "our-services",
        icon: <FileQuestionMark  className="menu-icon"  />,
        title: "Our Services",
        path: "/our-services",
    },
]


function Navbar({active}) {
    return (
        <div className="navbar"><span className="heading">Online library</span>
            {NavConfig.map( (menuItem) => {
                return(
                    <Link to={menuItem.path} className={`menu-item ${active == menuItem.name ? "active-menu" : ""}`}>
                        {menuItem.icon}
                        {menuItem.title}
                    </Link>
                );
            })}
            
            
            
           
        </div>
    )
}

export default Navbar