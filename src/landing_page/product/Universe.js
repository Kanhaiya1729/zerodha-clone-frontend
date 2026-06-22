import React from 'react';
function Universe() {
    return ( 
      <div className="container mt-5 ">
       <div className="row text-center"> 
        <h1>The Zerodha Universe</h1>
        <p>Extend your trading and investment experience even further with our partner platform</p>

        <div className="col-4 p-3 mt-5 ">
          <img src="Media/smallcaseLogo.png  "  alt=""/>
          <p className='text-small text-muted'>Thematic investemnt platform</p>
        </div>
         <div className="col-4 p-3 mt-5">
          <img style={{width:"90px"}} src="Media/streakLogo.png" alt="" />
           <p className='text-small text-muted'>Algo & strategy platform</p>
        </div>
         <div className="col-4 p-3 mt-5">
          <img src="Media/sensibullLogo.svg" alt=""/>
           <p className='text-small text-muted'>Options trading platfrom</p>
        </div>
            <div className="col-4 p-3 mt-5 ">
          <img style={{width:"170px"}} src="Media/zerodhaFundhouse.png  " alt=""/>
          <p className='text-small text-muted'>Asset management</p>
        </div>
         <div className="col-4 p-3 mt-5 ">
          <img src="Media/goldenpiLogo.png" alt=""/>
           <p className='text-small text-muted'>Bond trading platfrom</p>
        </div>
         <div className="col-4 p-3 mt-5">
          <img style={{width:"90px"}} src="Media/dittoLogo.png" alt=""/>
           <p className='text-small text-muted'>insurance</p>
        </div>
        <button className='p-3 btn btn-primary fs-5 mb-5' style={{width:"20%",margin:"0 auto"}}>Signup Now</button>

      </div>
    </div>
     );
}

export default Universe;