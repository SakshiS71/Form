import React, { useState } from "react";
function App(){
     const [fname,setfname] = useState("");
     const [sname,setsname] = useState("");
     const handlefchange=(e)=>{
      setfname(e.target.value);
     };
      const handleschange=(e)=>{
      setsname(e.target.value);
     };
     const handlesubmit=(e)=>{
      e.preventDefault();
      alert(`hello,${fname} ${sname}`)
     };
       return(
           <form onSubmit={handlesubmit}>
            <label>first Name:</label>
            <input type="text" value={fname} onChange={handlefchange}/><br/><br/>
             <label>Second Name: </label>
                   <input type="text" value={sname} onChange={handleschange}/><br/><br/>
                   <button type="submit">Submit</button>
           </form>
       );
  };
export default App;