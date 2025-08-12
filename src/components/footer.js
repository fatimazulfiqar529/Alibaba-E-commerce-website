import React from "react";
import './footer.css';
import logo from '../assests/images/logo.svg';
import facebook from '../assests/images/facebook.svg';
import Instagram from '../assests/images/Instagram.svg';
import tik from '../assests/images/tik.svg';
import wh from '../assests/images/wh.svg';

function Footer(){
return(
<div className="foot mt-5 pt-5">
    <nav className=" ps-2 pe-5 navbar navbar-expand-lg">
    <div className="container-fluid">
        <ul className="navbar-nav d-flex justify-content-start w-100">
            <li className="nav-item">
                <a className="nav-link mt-2" href="#">
                    <img src={logo}/>
                </a>
            </li>
        </ul>
             <ul className="navbar-nav d-flex justify-content-center w-100">
            <li className="nav-item">
                <a className="nav-link" href="#">
                    Facebook
                </a>
            </li>
   <li className="nav-item">
                <a className="nav-link" href="#">
                    Instagram
                </a>
            </li>
               <li className="nav-item">
                <a className="nav-link" href="#">
                    Tiktok
                </a>
            </li>
               <li className="nav-item">
                <a className="nav-link" href="#">
                    Whatsapp
                </a>
            </li>
        </ul>
            <ul className="navbar-nav d-flex justify-content-end w-100">
            <li className="nav-item">
                <a className="nav-link" href="#">
                    <img src={facebook}/>
                </a>
            </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                    <img src={Instagram}/>
                </a>
            </li>  <li className="nav-item">
                <a className="nav-link" href="#">
                    <img src={tik}/>
                </a>
            </li>  <li className="nav-item">
                <a className="nav-link" href="#">
                    <img src={wh}/>
                </a>
            </li>
        </ul>
    </div>
    </nav>
    <div className="d-flex flex-column justify-content-end align-items-end pe-5">
        <p><strong>Reach Us:</strong>support@aligeni.com</p>
        <p>sales@aligeni.com</p>
    </div>
    <span className="ms-4 minus"></span>
    <div className="mt-4 link d-flex justify-content-center gap-4">
        <p>2023 Relume.All right reserved.</p>
        <p className="text-decoration-underline">Privacy Policy</p>
            <p className="text-decoration-underline">Terms of Services</p>
        <p className="text-decoration-underline">Cookies Settings</p>

    </div>
</div>
);
}
export default Footer;