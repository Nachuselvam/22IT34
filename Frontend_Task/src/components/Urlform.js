import React, { useState } from "react";
import "../App.css";

const Urlform = () =>{
    const [longurl,setLongurl] = useState("");
    const [validityperiod,setValidityperiod] = useState("");
    const [Customcode,setCustomcode] = useState("");

    const handlesubmit = (e) =>{
        e.preventDefault();
    }

    return(
        <div className="auth-bg">
          <div className="auth-overlay">
              <form onSubmit={handlesubmit}>
                  <h2>Url Shortner Form</h2>
                  <input 
                    type="link"
                    placeholder="Long Url"
                    value={longurl}
                    onChange={(e) => setLongurl(e.target.value)}
                    required
                  /><br></br>
                  <input
                    type="number"
                    placeholder="Validity Period"
                    value={validityperiod}
                    onChange={(e) => setValidityperiod(e.target.value)}
                  /><br></br>
                  <input 
                    type="text"
                    placeholder="Custom Code"
                    value={Customcode}
                    onChange={(e) => setCustomcode(e.target.value)}
                  /><br></br>
                  <button type="Submit">Submit</button>
              </form>
          </div>
        </div>
    )
}

export default Urlform;