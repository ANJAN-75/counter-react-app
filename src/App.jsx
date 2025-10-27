import React, { useState } from 'react'

const App = () => {
  const [value, setvalue] = useState(0)
  const increase=()=>{
    
    setvalue(value+1)
  }
  const decrease=()=>{
    setvalue(value-1)
  }
  return (
    <div className='main'>
      <div className='num'>{value}</div>
      <div className="btn">
        <button onClick={increase}>Increase+</button>
        <button onClick={decrease}>Decrease</button>
      </div>
      
      
    </div>
  )
}

export default App