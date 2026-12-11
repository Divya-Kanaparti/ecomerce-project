import React from 'react'
import "../styles/nav.css"

const Nav = () => {
  return (
    <div>
      <nav className="navbar">

      <div className="logo">
        <img src="/myntra-logo.png" alt="Myntra" />
      </div>

      <div className="nav-links">
        <a href="#">MEN</a>
        <a href="#">WOMEN</a>
        <a href="#">KIDS</a>
        <a href="#">HOME</a>
        <a href="#">BEAUTY</a>
        <a href="#">GENZ</a>
        <a href="#">
          STUDIO <sup>NEW</sup>
        </a>
      </div>

      <div className="search-box">
        <FiSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search for products, brands and more"
        />
      </div>

      <div className="nav-actions">

        <div className="action">
          <FiUser />
          <span>Profile</span>
        </div>

        <div className="action">
          <FiHeart />
          <span>Wishlist</span>
        </div>

        <div className="action">
          <FiShoppingBag />
          <span>Bag</span>
        </div>

      </div>

    </nav>
        
    </div>
  )
}

export default Nav