
import React, { useState } from "react";
import './../styles/App.css';
import Input from "./Input";

const App = () => {
  const [name,setName]=useState("");
  return (
    <div>
        <p>Enter your name:</p>
        <Input setName={setName}/>
        {name!=="" && <p>Hello, {name}!</p>}
    </div>
  )
}

export default App
