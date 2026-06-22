import React from "react";
function Awards () {
    return (
        <div className="container p-5 mb-5" >
            <div className="row">
                <div className="col-6 p-5">
                    <img src='Media/largestBroker.svg' alt=""/>
                </div>
                 <div className="col-6 p-5 mt-5">
                    <h1>Largest stock broker in India</h1>
                    <p className="mb-5 ">2+ million Zerodha client contribute to over 15% of all retail order volume in India daily by trading and investing in</p>
                    <div className='row'>
                        <div className="col-6">
                             <ul>
                        <li>
                            <p>Future and Options</p>
                        </li>
                         <li>
                            <p>Comodity derivativesr</p>
                        </li>
                         <li>
                            <p>Currency derivative</p>
                        </li>
                    </ul>
                        </div>
                         <div className="col-6">
                            <ul>
                        <li>
                            <p>Stocks & IPOs</p>
                        </li>
                         <li>
                            <p>Direct mutual funds</p>
                        </li>
                         <li>
                            <p>Bond & Govt. Securities</p>
                        </li>
                    </ul>
                         </div>
                    </div>
     <img src='Media/pressLogos.png ' style={{width:"80%"}} alt=""/>

                    
                    
                 </div>
            </div>
        </div>
      );
}

export default Awards; 