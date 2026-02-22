import React from 'react'
import logo from "../../Assets/Images/glory.svg";
import "./Loader.css";
const Loader = () => {
  return (
    <div className='loader'>
      <img className='logo' src={logo} alt="" />
    </div>
  )
}

export default Loader;