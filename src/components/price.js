import React from "react";
import './price.css';
function Price(){
    return(
        <div className="price pb-5">
<div className="last d-flex flex-column justify-content-center align-items-center">
    <p id="monial">Pricing Plan</p>
    <p className="mt-4"><strong>Plans Designed for Every Seller</strong></p>
    <p className="custom">Whether you're starting fresh or scaling up, our pricing is made to support your groeth on Alibaba</p>
    <button id="time">One Time Packages</button>
</div>
<div className="contain d-flex justify-content-evenly gap-3">
    <div className="idea pt-5 ps-5 pe-5 pb-3 mt-5 d-flex flex-column align-items-center">
<p id="package">Starter Package</p>
<p id="upto">Upto 200 Products in</p>
<p id="lu">$35</p>
<p id="custom">One Time</p>
<span id="line"></span>
<div className=" mt-4 d-flex flex-column align-items-start gap-3">
<p id="check">
<i className="fas fa-check"></i>Upto 200 products</p>
<p id="check">
<i className="fas fa-check"></i>  Time 2 weeks max</p><p id="check">
<i className="fas fa-check"></i>  Competitors Analysis</p><p id="check">
<i className="fas fa-check"></i>  SEO Friendly Analysis</p><p id="check">
<i className="fas fa-check"></i>  High Converting Keywords</p>
<button className="get mt-5">Get Started</button>
</div>
    </div>
    <div className="idea pt-5 ps-5 pe-5 pb-3 mt-5 d-flex flex-column align-items-center">
<p id="package">Busniess Plan</p>
<p id="upto">Upto 500 Products in</p>
<p id="lu">$60</p>
<p id="custom">One Time</p>
<span id="line"></span>
<div className=" mt-4 d-flex flex-column align-items-start gap-3">
<p id="check">
<i className="fas fa-check"></i>Upto 500 products</p>
<p id="check">
<i className="fas fa-check"></i>  Time 3 weeks max</p><p id="check">
<i className="fas fa-check"></i>  Competitors Analysis</p><p id="check">
<i className="fas fa-check"></i>  SEO Friendly Analysis</p><p id="check">
<i className="fas fa-check"></i>  High Converting Keywords</p>
<p id="check">
<i className="fas fa-check"></i>  Month-end optimisation report</p>
<button className="get">Get Started</button>
</div>
    </div>
</div>
</div>
    )
}export default Price;