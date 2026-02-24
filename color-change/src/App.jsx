import React, { useState } from 'react'

const App = () => {
  const [color,setColor] = useState("blue")
  return (
    <div className=' w-screen h-screen'
    style={{background:color}}
    
    >
      <div className='flex absolute bottom-7 w-full justify-center gap-5'>
      <button className='border-2 px-3 py-2 rounded-2xl bg-pink-600' onClick={()=>setColor("pink")} >pink</button>
      <button className='border-2 px-3 py-2 rounded-2xl bg-yellow-600'onClick={()=>setColor("yellow")}>yellow</button>
      <button className='border-2 px-3 py-2 rounded-2xl bg-green-500'onClick={()=>setColor("green")}>green</button>
      <button className='border-2 px-3 py-2 rounded-2xl bg-orange-500'onClick={()=>setColor("orange")}>orange</button>
      <button className='border-2 px-3 py-2 rounded-2xl bg-violet-600'onClick={()=>setColor("violet")}>violet</button>
      <button className='border-2 px-3 py-2 rounded-2xl bg-purple-700' onClick={()=>setColor("purple")}>purple</button>
      <button className='border-2 px-3 py-2 rounded-2xl bg-black text-white' onClick={()=>setColor("black")}>black</button>
      <button className='border-2 px-3 py-2 rounded-2xl bg-red-700' onClick={()=>setColor("red")}>red</button>
      <button className='border-2 px-3 py-2 rounded-2xl bg-magenta-700' onClick={()=>setColor("magenta")}>magenta</button>
      </div>
    </div>
  )
}

export default App
