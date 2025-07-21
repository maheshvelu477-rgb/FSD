 import React, { useContext,useState } from "react";
 import { Context } from "./App";
 
function Btn(){
    const [ signedIn,setSignedIn]=useContext(Context);
    //     const [ signedIn,setSignedIn]=useState(false);

    return(
        <button onClick={()=>setSignedIn(!signedIn)}>
        {signedIn ? 'signed Out' : 'Sign in'}
        </button>
    );
}
export default Btn;