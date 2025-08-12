import React from "react";
import './navbar.css';
import logo from '../assests/images/logo.svg';
function Navbar(){
    return(
<div className="navbar mt-3 ps-2 ms-3 ps-2 me-3 pe-2">
    <nav className="navbar navbar-expand-lg w-100">
        <div className="container-fluid">
            <ul className="navbar-nav d-flex justify-content-start">
                <li className="nav-item">
                    <a className="nav-link" href="#">
                        <img id="logo" src={logo} alt="Aligeni Logo"/>
                    </a>
                </li>
                </ul>
                <ul className="navbar-nav d-flex justify-content-end gap-2">
                    <li className="nav-item">
                        <a  className="home nav-link" href="#">Home</a>
                    </li>
                   <li className="nav-item">
                        <a className="about nav-link" href="#">About Us</a>
                    </li>
                 <li className="nav-item">
                        <a className="service nav-link" href="#">Services</a>
                    </li>
                 <li className="nav-item">
                        <a className="nav-link" href="#">
                            <button id="contact">Contact Us</button>
                        </a>
                    </li>
                </ul>
        </div>
    </nav>
</div>
    );
}
export default Navbar;