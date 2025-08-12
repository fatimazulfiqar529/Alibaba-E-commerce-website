import React from "react";
import './about.css';
import fram9 from '../assests/images/fram9.svg';
import fram8 from '../assests/images/frame8.svg';
import fram10 from '../assests/images/fram10.svg';
import fram11 from '../assests/images/frame11.svg';
import logo from '../assests/images/logo.svg';
function About(){
    return(
        <div className="about mt-5 pt-3 ms-5 me-5 pb-5 d-flex flex-column flex-md-row justify-content-start gap-5">
    <div className="image d-flex flex-column align-items-start gap-1">
    <div className="d-flex justify-content-start gap-1">
    <img src={fram9} alt="farme 9"/>
    <img src={fram8} alt="farme 8"/>
    </div>
    <div className="d-flex justify-content-start gap-1">
    <img src={fram10} alt="farme 10"/>
    <img src={fram11} alt="farme 11"/>
    </div>
    </div>
    <div className="d-flex flex-column gap-1">
    <div className="d-flex flex-row justify-content-start align-items-start gap-3">
        <p className="relate pt-2">About </p>
    <img className="icon" src={logo}/>
    </div>
    <p className="par mt-4">At AliGeni, we help sellers grow their business on Alibaba by making their product listings more <strong>effective</strong>,<strong>professional</strong>, and <strong>visible</strong>.</p>
    <p className="par">Creating product titles, writing descriptions, choosing the right categories, and staying compliant with Alibaba’s rules can take a lot of time and effort — especially for busy sellers. That’s where we come in.
</p>
<p className="par">We are a team of <strong>50+</strong> experienced professionals who understand the platform inside and out. Our goal is to support businesses with Professional SEO for Listings. Expert, high-quality product optimization services that deliver real results.</p>
   <p className="par">Whether you’re just starting out or managing an existing store, we become your extended team — making sure your listings are fully optimized, compliant, and ready to attract more buyers.</p>
   <p className="par">AliGeni is built to help sellers<strong> save time, grow smarter, and succeed faster.</strong>

</p>
    </div>
    </div>
    );
}
export default About;