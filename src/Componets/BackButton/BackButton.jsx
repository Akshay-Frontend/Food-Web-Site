import React from 'react'
import "./BackButton.css"
import { Link } from 'react-router-dom'


const BackButton = () => {
  return (
    <div>
      <Link to="/"  >
       <button className='back-btn'> BACK  </button>
      </Link>
    </div>
  )
}

export default BackButton
