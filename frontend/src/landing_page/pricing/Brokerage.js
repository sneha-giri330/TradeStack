import React from 'react';

function Brokerage() {
    return (
       <div className='container border-top pt-5 ps-5 pb-5' style={{ padding:"9rem" }}>
            <div className='row'>
                <div className='col-md-9'>
                    <a href='' style={{textDecoration:"none"}}><h4  style={{marginLeft:"12rem"}}>Brokerage Calculator</h4></a>

                <ul className='text-muted mt-5' style={{fontSize: "14px",lineHeight:"38px" }}>
                    <li>
                    Call & Trade and RMS auto-squareoff:Additional charges of ₹50 +
                    GST per order.
                    </li>
                    <li>Digital contract notes will be sent via e-mail.</li>
                    <li>
                    Physical copies of contract notes, if required, shall be charged
                    ₹20 per contract note.
                    Courier charges apply.
                    </li>
                    <li>
                    For NRI account (non-PIS), 0.5% or ₹100 per executed order for
                    equity (whichever is lower).
                    </li>
                    <li>
                    For NRI account (PIS), 0.5% or ₹200 per executed order for equity
                    (whichever is lower).
                    </li>
                    <li>
                    If the account is in debit balance, any order placed will be
                    charged ₹40 per executed order instead of ₹20 per executed order.
                    </li>
                </ul>

                </div>

                <div className='col-md-1'></div>

                <div className='col-md-2'>
                <a href='' style={{textDecoration:"none"}}><h4>List of Charges</h4></a>
                </div>
            </div>
       </div>
     );
}

export default Brokerage;