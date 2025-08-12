import React from "react";
import './test.css';
import GRAY from '../assests/images/GRAY.svg';
import blue from '../assests/images/blue.svg';
import girl from'../assests/images/girl.svg';
import indian from '../assests/images/indian.svg';
import arrow from '../assests/images/arrow.png';
function Test(){
    return(
<div className="test pt-4 pb-4">
    <div className="testmonial pt-5 pb-5 d-flex flex-column align-items-center align-content-center justify-content-center">
        <p id="monial">TESTIMONIALS</p>
        <p className="customer mt-4">See what customers are saying</p>
         <div className="d-flex justify-content-evenly gap-3">
   <div className="fatima mt-5">
    <img id="gray" src={GRAY}></img>
    <div className="overlay pe-2 d-flex flex-row justify-content-between w-100">
<p className="ps-3">Jalen Kyle<br/><span className="light">Founder of Media-house</span></p>
  <button className="butt mt-4">
  <i className="aho fas fa-play"></i></button>
    </div>
    </div>
     <div className="fatima mt-5">
    <img id="gray" src={blue}></img>
    <div className="overlayy pe-2 d-flex flex-row justify-content-between w-100">
<p className="ps-3">Alexander<br/><span className="light">Content Writer</span></p>
  <button className="butto mt-4">
  <i className="aho fas fa-pause"></i></button>
    </div>
    </div>
     <div className="fatima mt-5">
    <img id="gray" src={girl}></img>
    <div className="overlayy pe-2 d-flex flex-row justify-content-between w-100">
<p className="ps-3">Emily Grace<br/><span className="light">Marketing Head</span></p>
  <button className="butto mt-4">
  <i className="aho fas fa-play"></i></button>
    </div>
    </div>
      <div className="fatima mt-5">
    <img id="gray" src={indian}></img>
    <div className="overlayy pe-2 d-flex flex-row justify-content-between w-100">
<p className="ps-3">Daniel Ethan<br/><span className="light">Product Designer</span></p>
  <button className="butto mt-4">
  <i className="aho fas fa-play"></i></button>
    </div>
    </div>
   </div>
    </div>
    <div className="mt-2 d-flex justify-content-center">
<button className="show">Show More</button>
<img src={arrow}></img>
    </div>
</div>

    );
}
export default Test;