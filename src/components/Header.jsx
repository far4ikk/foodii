import React from 'react'
import "./header.css"
function Header() {
  return (
    <div>
      <header className='container'>
        <img src="./img1.png" alt="" />
        <nav>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Menu</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Offers</a></li>
          </ul>
        </nav>
        <button>📞 Contacts </button>

      </header>
    </div>
  )
}

export default Header
