
import React, {useState} from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const FormExample=()=>{

    const[userName,setUserName]=useState("")
    const[newUserDetails,setNewUserDetails]=useState()
    const notify = () => toast("your data is successfully!");
    const getUserName=(event)=>{
       setUserName(event.target.value)
    }
    const userDetails=(e)=>{
       e.preventDefault()
        setNewUserDetails(userName)
        notify()
    }
        return (
        <section className='formSection'>
           <h2>HEllo,{newUserDetails}</h2>
           <ToastContainer />
        <div className='inputDiv'>
        <form onSubmit={userDetails}>
             <input type="text" placeholder="enter your name" onChange={getUserName}/>
            <br/>
            <button className='su' type='submit'>submit</button>
        </form>
          
        </div>
        </section>
    )
}
export default FormExample