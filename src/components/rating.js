import React from "react";
import './rating.css';
function Rating(){
    return(
<div className="Rate">
    <div className="d-flex pt-5 pb-3 ps-1 pe-5 justify-content-evenly gap-5">
        <div className="d-flex flex-column">
            <p id="plus">18+</p>
            <p>Industries We've Served</p>
        </div>
          <div className="d-flex flex-column">
            <p id="plus">50+</p>
            <p>Team Members</p>
         </div>
          <div className="d-flex flex-column">
            <p id="plus">98%</p>
            <p>Client Satisfaction</p>
        </div>
          <div className="d-flex flex-column">
            <p id="plus">24/7</p>
            <p>Support Assistance</p>
        </div>
    </div>
    </div>
    );
}
export default Rating;