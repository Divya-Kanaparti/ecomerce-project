// import React from 'react'
// import { Link } from 'react-router'
// import "../styles/components/Nav.css"

// const Nav = () => {
//   return (
//     <nav className="navbar">

//       <div className="logo">
//         <Link to="/">
//           <img src="/myntra-logo.png" alt="Myntra" />
//         </Link>
//       </div>

//       <div className="nav-links">
//         <Link to="/men">MEN</Link>
//         <Link to="/women">WOMEN</Link>
//         <Link to="/kids">KIDS</Link>
//         <Link to="/">HOME</Link>
//         <Link to="/beauty">BEAUTY</Link>
//         <Link to="/genz">GENZ</Link>
//       </div>

//       <div className="search-box">
//         <span className="search-icon">🔍</span>
//         <input
//           type="text"
//           placeholder="Search for products, brands and more"
//         />
//       </div>

//       <div className="nav-actions">

//         <Link to="/profile" className="action">
//           <span>♙</span>
//           <span>Profile</span>
//         </Link>

//         <Link to="/login" className="action">
//           <span>🔑</span>
//           <span>Login</span>
//         </Link>

//         <Link to="/register" className="action">
//           <span>👤</span>
//           <span>Register</span>
//         </Link>

//         <Link to="/bag" className="action">
//           <span>🛍</span>
//           <span>Bag</span>
//         </Link>

//       </div>

//     </nav>
//   )
// }

// export default Nav


import React from 'react'
import { Link } from 'react-router'
import "../styles/components/Nav.css"

const Nav = () => {
  return (
    <nav className="navbar">

      <div className="logo">
        <Link to="/">
          <img src="/myntra-logo.png" alt="Myntra" />
        </Link>
      </div>

      <div className="nav-links">
        <Link to="/men">MEN</Link>
        <Link to="/women">WOMEN</Link>
        <Link to="/kids">KIDS</Link>
        <Link to="/">HOME</Link>
        <Link to="/beauty">BEAUTY</Link>
        <Link to="/genz">GENZ</Link>
      </div>

      <div className="search-box">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search for products, brands and more"
        />
      </div>

      <div className="nav-actions">

        <Link to="/profile" className="action">
          <span>♙</span>
          <span>Profile</span>
        </Link>

        <Link to="/login" className="action">
          <span>🔑</span>
          <span>Login</span>
        </Link>

        <Link to="/register" className="action">
          <span>👤</span>
          <span>Register</span>
        </Link>

        <Link to="/cart" className="action">
          <span>🛍</span>
          <span>Bag</span>
        </Link>

      </div>

    </nav>
  )
}

export default Nav