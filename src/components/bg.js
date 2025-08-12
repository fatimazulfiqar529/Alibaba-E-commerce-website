import React from "react";
import './bg.css';
import baaba from '../assests/images/baaba.svg';
import mbl from '../assests/images/mbl.svg';
import Frame from '../assests/images/Frame.svg';
function Header(){
    return(
        <div className="header">
            <div className="head">
                <div className="content d-flex mt-5 pt-3 ms-5 flex-row justify-content-between align-items-between">
                    <div className="d-flex flex-column justify-content-between gap-3">
                    <p className="text">Improve your <span id="sales">product</span><br/>listings on <img id="alibaba" src={baaba} alt="alibaba icon"/>Get <span id="sales">more sales <br/> faster</span> </p>
                   <div className="d-flex flex flex-column">
                    <p className="desc">A trusted team of <strong>50+ experts</strong>, making your alibaba listings better,faster and fully optimized.</p>
               <button className="mb-5 button">Get Started</button>
               </div>
                </div>
                <img className="mbl" src={mbl}></img>
                </div>
                <img className="frame d-flex justify-content-end" src={Frame}></img>
            </div>
            </div>
    );
}
export default Header;