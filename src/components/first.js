import React from "react";
import Navbar from "./navbar";
import Header from "./bg";
import './first.css';
import Rating from "./rating";
import About from "./about";
import Vision from "./vision";
import Test from "./test";
import List from "./listind";
import Footer from "./footer";
import Price from "./price";
function First(){
    return(
<div className="first mt-5   mb-3">
    <Navbar />
    <Header />
    <Rating />
    <About />
    <Vision />
    <Test />
    <List />
    <Footer />
    <Price />
</div>
    );
}
export default First;