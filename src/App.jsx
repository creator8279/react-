import React from 'react'

const App = () => {
  const handleclick=(msg)=>
  {
    alert(msg);
  }
  return (
    <div>
      <button onClick={()=>handleclick("i can do anything")}>click</button>
    </div>
  )
}

export default App
