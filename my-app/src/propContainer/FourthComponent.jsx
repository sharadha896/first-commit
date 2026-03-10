import  React from 'react'
const FourthComp=(props)=>{
    const {model,year,performance,color}=props.myCar
    return(
        <div>
        <div>{model}</div>
        <div>{year}</div>
        <div>{performance}</div>
        <div>{color}</div>
        </div>
    )
}
export default FourthComp