import React from 'react'

const Navigation = () => {
  return (
    <div>
       <nav>
        <div className="logo">
            <img src="./images/images.png" alt="logo" className="logo-img" />
        </div>
        <ul>
            <li href="#">MENU</li>
            <li href="#">LOCATION</li>
            <li href="#">ABOUT</li>
            <li href="#">CONTACT</li>
        </ul>
        <button>login</button>
        </nav>
    </div>
  )
}

export default Navigation
