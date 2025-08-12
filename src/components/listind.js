import React from "react";
import './frame.css';
import first from '../assests/images/first.svg';
import second from '../assests/images/second.svg';
import third from '../assests/images/third.svg';
import fourth from '../assests/images/fourth.svg';
function List(){
    return(
        <div className="listing mt-5 pt-3">
            <div className="d-flex flex-column align-items-center justify-content-center">
                <p id="monial">Behind the listings</p>
                <p className="custom mt-4">See how our team hepls sellers shine on Alibaba with better listings,real support and smart tools</p>
                <div className="brand d-flex justify-content-center gap-4">
                    <div className="image-con">
                    <button className="left"><i className="fas fa-arrow-left"></i></button>
                    <img className="fir" src={first}/></div>
                   
                    <img className="sec" src={second}/>
                    <div className="image-con">
                    <img className="third" src={third}/>
                                        <button className="right"><i className="fas fa-arrow-right"></i></button>
</div>
                    <img className="fourth" src={fourth}/>

                </div>
                 <div className="mt-5 dot d-flex justify-content-center gap-2">
                   <i id="black" className="fas fa-circle"></i>
                <i className="gray fas fa-circle"></i>
                   <i className=" gray fas fa-circle"></i>
                   <i className="gray fas fa-circle"></i>
                   <i className="gray fas fa-circle"></i>
                     <i className="gray fas fa-circle"></i>
                   <i className=" gray fas fa-circle"></i>
                   <i className="gray fas fa-circle"></i>


                </div>
            </div>
        </div>
    );
}
export default List;