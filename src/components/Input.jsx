import React from 'react'

const Input = (props) => {
    function handleClick(e){
        props.setName(e.target.value);
    }
  return (
    <div>
      <input type='text' onChange={handleClick}></input>
    </div>
  )
}

export default Input
