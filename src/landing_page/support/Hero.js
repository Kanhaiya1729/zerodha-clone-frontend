import React from 'react';
function Hero() {
    return ( 
      <section className="container-fluid" id="supportHero">
      <div className=" p-5" id="supportWrapper">
        <h4>
          Support Portal
        </h4>
        <a href='/'>Track Tickets</a>
      </div>
      <div className="row p-5 m-3 " >
        <div className="col-6 p-5" >
          <h1 className='fs-3'>Search for an answer or browse help topics to create a ticket</h1>
          <input className='mt-3 mb-3 '  placeholder='Eg. how do i activate F&O,why is my order getting rejected'/>
          <br/>
          <a className=''style={{marginLeft:'1px'}}  href='/'>Track account opening</a>
          <a className=''style={{marginLeft:'30px'}}  href='/'>Track segment activation </a>
          <a className=''style={{marginLeft:'30px'}}  href='/'>Intraday margins</a>
          <a className=''style={{marginLeft:'30px'}}  href='/'>Kite user</a>
        </div>
        <div className="col-6 p-5 " >
            <h1>Featured</h1>
            <ol>
              <li>< a href='/'>Current Takeovers and Delisting-janurary 2024 </a></li>
              <li><a href='/'>Latest intraday leverage-MIS & CO </a></li>
            </ol>
           
        </div>
      </div>
      </section>
     );
}

export default Hero;