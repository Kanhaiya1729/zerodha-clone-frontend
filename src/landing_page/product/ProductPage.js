import React from "react";
// import Navbar from '../Navbar';
import Hero from "./Hero";
import Leftsection from "./Leftsection";
import Rigthsection from "./Rightsection";
import Universe from "./Universe";
// import Footer from '../Footer';
function ProductPage() {
  return (
    <>
      <Hero />
      <Leftsection
        imageURL="Media/kite.png"
        productName="Kite"
        productDescription="Our ulta-fast flagship trading platform with streaming market data,advanced charts,an elegant UI,and more.Enjoy the Kite experience seamlessly on your Android and iOS devices"
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
      />
      <Rigthsection 
       imageURL="Media/console.png"
        productName="Console"
        productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investement with in-depth reports and visualisation."
         learnMore=""
      />
      <Leftsection
        imageURL="Media/coin.png"
        productName="Coin"
        productDescription="Buy direct mutual funds online,commission-free,delivered directly to your Demat account.Enjoy the investment experience on your Android and iOS devices"
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
      />
      <Rigthsection
      imageURL="Media/kiteconnect.png"
        productName="Kite Connect API"
        productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investement with in-depth reports and visualisation."
         learnMore="" />
      <Leftsection
        imageURL="Media/varsity.png"
        productName="Varsity mobile"
        productDescription="An easy to grasp collection, of stock market lessons with in-depth coverage and illustration.Content is broken down into bite-size cards to help you learn on the go."
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
      />
      
      <Rigthsection
      imageURL="Media/console.png"
        productName="Console"
        productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investement with in-depth reports and visualisation."
         learnMore="" />
         <p className="text-center mb-5">Want to know more about our technology stack? Check out the Zerodha.tech blog.</p>
      <Universe />
    </>
  );
}

export default ProductPage;
