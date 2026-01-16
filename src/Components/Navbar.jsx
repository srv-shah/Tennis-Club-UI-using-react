import React from 'react'
import "./navbar.css";

const Navbar = () => {
  return (
    <div className='nav'>
        <h2>Horizon Court</h2>
        <div className='links'>
            <a href="#">About Us</a>
            <a href="#">Services</a>
            <a href="#">Coaches</a>
            <a href="#">Events</a>
            <a href="#">Contacts</a>
        </div>
        <button>Book Now <i class="ri-arrow-right-up-long-line"></i></button>
    </div>
  )
}

export default Navbar