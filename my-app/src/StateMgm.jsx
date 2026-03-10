import React from 'react'
import {useState, useEffect} from 'react'
const StateMgm=()=>{
    const [city, setCity] = useState("Kurnool")
    useEffect(()=>{
        if(city==="Bombai"){
       setCity("vizag")
    }
    else{
        setCity("pullur")
    }
    },[city])

    return (
        <div>
            <h1>I live in {city}</h1></div>
    )
}
  export default StateMgm