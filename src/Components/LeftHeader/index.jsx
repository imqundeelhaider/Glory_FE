import React from 'react'
import "./leftHeader.css";
const LeftHeader = () => {

  console.log(localStorage.getItem, "testing")
  return (
    <div className='left-header'>
        <p className='admin-name'>Welcome, {localStorage.getItem('userName')}</p>
        <span className='dashboard-heading'>Dashboard</span>
    </div>
  )
}

export default LeftHeader