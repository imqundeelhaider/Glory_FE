import React from 'react'
import { BiSearch } from 'react-icons/bi'
import "./rightHeader.css";
import { IoMdSettings } from 'react-icons/io';
import { PiChatCenteredTextFill } from 'react-icons/pi';
const RightHeader = () => {
  return (
    <div className='right-header'>
        <div className="searchbar">
            <span><BiSearch/></span>
            <input type="text" placeholder='Search' />
        </div>
        <span className='settings-icon'><IoMdSettings/></span>
        <span className='chat-icon'><PiChatCenteredTextFill /></span>
    </div>
  )
}

export default RightHeader