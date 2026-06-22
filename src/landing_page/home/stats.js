import React from 'react';
function Stats() {
    return (
        <div className='container p-3'>
            <div className='row p-5'>
            <div className='col-6 p-5'>
                <h1 className='fs-2 mb-5'>Trust with confidence</h1>
                 <h2 className='fs-4'>Custtomer-first always</h2>
                 <p className='text-muted'>That's why 1.3+ crore customers trust zerodha with ₹3.5+ lakh crore worth of equity investment </p>

                  <h2  className='fs-4'>No spam or gimmicks</h2>
                 
                 <p className='text-muted'>No gimmicks, spam, "gamification", or annoying push notification.High quality apps that you use at your pace, the way you like. </p>

                   <h2  className='fs-4'>The Zerodha universe</h2>
                 
                 <p className='text-muted'>Not just app,but a whole ecosystem .Our investment in 30+ fintech startup offer you tailored services specific to you need  </p>

                  <h2  className='fs-4'>Do better with money</h2>
                 <p className='text-muted'>With initiative like Nudge and kill switch, we don't just faciliate transcation, but actively help you do better with your money  </p>
            </div>
              <div className='col-6'>
                <img src='Media/ecosystem.png' style={{width:"90%"}} alt=""/>
                <div className='text-centered'>
                    <a href='/' className='mx-10 ' style={{textDecoration:"none"}}>Explore our product  <i class="fa-solid fa-arrow-right"></i></a>
                    <a href='/' className='' style={{textDecoration:"none"}}>Try kite</a>
                </div>
              </div>
              </div>
        </div>
     );
}

export default Stats;