import React from "react";
function Team() {
  return (
    <div className="container">
      <div className="row p-5 border-top">
        <h1 className="text-center mt-5 ">People</h1>
      </div>
      <div className="row p-5 mb-5 text-muted fs-6 ">
        <div className="col-6 p-5 text-center">
          <img
            src="/Media/kanha.jpg"
            alt="profile"
            style={{
              width: "200px",
              height: "200px",
              borderRadius: "100%",
               filter: "grayscale(100%)",
               marginLeft:"50px"
            }}
            alt=""
          />
          <h4 className="mt-3 text-center ">Kanhaiya Sahani</h4>
          <h6>(Developer)</h6>
        </div>
        <div className="col-6 p-5">
        <p>Nitin bootstraped and founded zerodha in 2019 to overcome the hurdle he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry. </p> 
        <p>He is a member of the SEBI Secondary Market Advisory Comittee (SMAC) and the Market Data Advisiory Comittee(MDAC). </p>
        <p>Playing basketball is his zen.</p>
        <p>Connect <a href="/" style={{textDecoration:"none"}}>onHomepage</a>/<a href="/"  style={{textDecoration:"none"}}>TradingQnA</a>
        /<a href="/" style={{textDecoration:"none"}}>Twitter</a></p>
        </div>
      </div>
    </div>
  );
}

export default Team;
