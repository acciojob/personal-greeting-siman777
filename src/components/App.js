
import React, { useState } from "react";
import './../styles/App.css';
import Input from "./Input";

const App = () => {
  const [name,setName]=useState("");
  return (
    <div>
        <Input setName={setName}/>
        {name!=="" && <p>`Hello, {name}!`</p>}
    </div>
  )
}

export default App
