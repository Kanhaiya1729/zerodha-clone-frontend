import React from 'react';
function Pricing() {
    return ( 
        <div className='container'>
            <div className='row'>
                <div className='col-4'>
                    <h1 className='mb-3'>Unbeatble pricing </h1>
                    <p>We pioneered the concept of discount broking and price transparency in india .Flat fees and no hidden charge </p>
                     <a href='/' className='mx-10 ' style={{textDecoration:"none"}}>see pricing <i class="fa-solid fa-arrow-right"></i></a>
                </div>
                <div className='col-2'></div>
                <div className='col-6 mb-5'>
                    <div className='row text-centered '>
                        <div className='col p-2 border'>
                            <h1 className='mb-3'>₹0</h1>
                            <p>Free equity delivery and<br/>direct mutual funds </p>
                            
                        </div>
                        <div className='col border'>
                            <h1 className='mb-3'>₹20</h1>
                            <p>Intraday F&O </p>
                        </div>
                    </div>
                </div>
                
            </div>
        </div>
     );
}

export default Pricing;