import React from "react";
function Leftsection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5 ">
      <div className="row">
        <div className="col-5 ">
          <img src={imageURL}  alt="" />
        </div>
        <div className="col-1"></div>
        <div className="col-6 p-5 mt-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div>
            {" "}
            <a href={tryDemo}>Try Demo</a>
            <a href={learnMore} style={{marginLeft:"50px"}} >Learn More</a>
          </div>
          <div className="mt-3">
            <a href={googlePlay}>
              <img src="Media/googlePlayBadge.svg" alt="" />
            </a>
            <a href={appStore} >
              <img src="Media/appstoreBadge.svg" style={{marginLeft:"50px"}} alt=""/>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Leftsection;
