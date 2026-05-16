import React from "react";
function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mb-5">
        <h1 className="fs-2 text-center">
          We pioneered the discount broking model in India.<br/>Now, we are breaking
          ground with our technology.
        </h1>
      </div>
      <div className="row p-5 mt-5 border-top  mb-5 text-muted fs-6 ">
        <div className="col-6 p-5">
            <p>We lick-started operation on the 15th of august,2010 with the goal ofbreaking all barriers that traders and investors face in India in terms of cost, support ,and technology.we named the company Zerodha,a combination of Zero and "Rodha";the sanskrit word for barrier.</p>
              <p>Today,our discruptive pricing models and in-house technology have made us the biggest stock broker in india.</p>
            
            <p> Over 1+ crore clients place millions of order every day through our powerful ecosystem of investment platform,contributing over 15% of all Indian retail trading volume</p>
        </div>
        <div className="col-6 p-5">
          <p>
            In addition,we run a number of popular open online educational and community initiatives to empower ratail trader and investors.<p/>
           <p> <a href="#" style={{textDecoration:"none"}}>Rainmatter</a>,our fintech funds and incubator,has invested in several fintech startups with the goal of growing the indian capital markets.</p>
           <p>And yet,we are always up to something new every day. catch up on the latest updates on our blog or see what the media is saying about us.</p>
            

          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
