import React from 'react';
function Footer() {
    return ( 
      <footer style={{backgroundColor:"	rgb(250, 250, 250)"}}>
      <div className="container border-top mt-5 " >
         <div className='row mt-5'>
            <div className='col'>
                <img src='Media/logo.svg' style={{width:"50%"}}  alt=""/>
                <p>&copy; 2010-2024,Not Zerodha Broking Ltd. All rights reserved</p>
                <i className="fa-brands fa-twitter"></i> 
                <i className="fa-brands fa-facebook"></i>
                <i className="fa-brands fa-instagram"></i>
                <i className="fa-brands fa-linkedin"></i>
                <i className="fa-brands fa-telegram"></i>
                
            </div>
             <div className='col' style={{textDecoration:"none"}}>
                <p>Company</p>
                <a href="/">About</a>
                <br/>
                <a href="/">Products</a>
                 <br/>
                <a href="/">Pricing</a>
                 <br/>
                <a href="/">Referral programme</a>
                 <br/>
                <a href="/">Career</a>
                 <br/>
                <a href="/">Zerodha,tech</a>
                 <br/>
                <a href="/">Press & Media</a>
                 <br/>
                <a href="/">Zerodha cares(CSR)</a>

             </div>
              <div className='col'>
                 <p>Support </p>
                 <a href="/">Contact</a>
                <br/>
                <a href="/">Support Portal</a>
                 <br/>
                <a href="/">Z-Coonect blog</a>
                 <br/>
                <a href="/">List of charges</a>
                 <br/>
                <a href="/">Downloads & resources</a>
                
              </div>
               <div className='col'>
                 <p>Account</p>
                 <a href="/">Open an account</a>
                <br/>
                <a href="/">Fund transfer</a>
                 <br/>
                <a href="/">60 day challenge</a>
                
               </div>
            
         </div>
         <div className='mt-5 text-small text-muted 'style={{fontSize:"16px"}} >
            
         <p >Zerodha Broking Ltd.: Member of NSE & BSE – SEBI Registration no.: INZ000031633. CDSL/NSDL: Depository services through Zerodha Broking Ltd. SEBI Registration no.: IN-DP-431-2019.</p>
        <p>Commodity Trading through Zerodha Commodities Pvt. Ltd. MCX: 46025 – SEBI Registration no.: INZ000038238. Registered Address: #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru – 560078, Karnataka, India. For any complaints pertaining to securities broking, please write to complaints@zerodha.com</p>

        <p> Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI.</p>
        <div style={{ marginTop: "10px" }}>
  <div style={{ margin: "20px 0", padding: "0 60px " }} >
 <div className="px-3 mt-3  d-flex justify-content-center gap-3 flex-wrap"  >
  <a href="#">NSE</a>
  <a href="#">BSE</a>
  <a href="#">MCX</a>
  <a href="#">Terms</a>
  <a href="#">Privacy</a>
</div>
</div>
</div>
        </div>
      </div>
      </footer>
     );
}

export default Footer;