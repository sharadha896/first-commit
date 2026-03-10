import React from 'react'
let fruits=["apple","Mango"]
let players=[
  {
    cricket:"Matheesha",
    kabbadi:"PradeepNarval",
    chess:"Gukesh",
  }
]
const SampleArray = () => {
  return (
    <div>
      {players.map((item)=>{
        return (
          <div className='c'>
           <i>I love {item.cricket}</i><br/>
           <i>My favourite kabaddi player {item.kabbadi}</i><br/>
           <i>very talented person is {item.chess}</i>
          </div>
        )
      })}
      {players.item[0].chess}
    </div>
  )
}

export default SampleArray
