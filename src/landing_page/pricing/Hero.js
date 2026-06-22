import React from 'react';
function Hero() {
    return ( 
         <div className="container">
     
      <div className="row p-4 mt-5 border-bottom mb-5 ">
        <h1 className='text-center'>Pricing</h1>
        <h3 className='text-center text-muted fs-5 mt-4'>Free equity investment and flat 20 traday and F&O trader</h3>
        <div className="col-4 p-4 text-center">
            <img src='Media/pricingEquity.svg' alt="" />
            <h1 className='fs-3'>Free equity delivery</h1>
            <p className='text-muted'>All equity delivery investemnt(NSE,BSE),are absolutely free -0 brokerage</p>
            </div>
         <div className="col-4 p-5 text-center">
            <img src='Media/intradayTrades.svg' alt="" />
            <h1 className='fs-3'>Intraday and F&O trades</h1>
            <p className='text-muted'>Flat Rs.20 or 0.03%(Which is lower) per executed order on intraday trades across equity,currency,and commodity trades</p>
            </div>
            <div className="col-4 p-5 text-center">
            <img src='Media/pricingEquity.svg' alt="" />
            <h1 className='fs-3'>Free equity delivery</h1>
            <p className='text-muted'>All direct mutual investemnet are absolutely free- 0 commissions & DP charge.</p>
            </div>
      </div>
    </div>
     );
}

export default Hero;