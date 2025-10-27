import { useState } from "react";
import "./App.css";
import icon from "./assets/icon-menu.svg";
import closeIcon from "./assets/icon-menu-close.svg";



function NavigationMenu() {

const [navLink, setNavLink] = useState(["Home", "New", "Popular", "Trending", "Categories" ]);

const [isOpen,  setIsOpen] = useState(false);


    return (

        <div className="nav-news">

            {!isOpen && (
                <div className="menu-icon" onClick={() => setIsOpen(true)}>
                <img src={icon} alt="icon"  />
                </div>
            )}
            
            {isOpen && (
                <div className="close-icon" onClick={() => setIsOpen(false)}>
                <img src={closeIcon} alt="closeIcon" />
                </div>
            )}
            
            
        <nav className="nav-links">
            <ul className={isOpen ? "show-nav" : ""}>
            {navLink.map((navList, index) => (
                <li key={index}>
                    <a href={`#${navList}`}>{navList}</a>
                    </li>
            ))}
           </ul> 
        </nav>
           
            

        </div>
        
    )
}

export default NavigationMenu;