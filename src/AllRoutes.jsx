// // import React from 'react'
// // import { Routes, Route } from 'react-router'
// // const AllRoutes = () => {
// //   return (
// //     <div>
// //         <Routes>
// //             {/* admin */}

// //             {/* users */}
// //             <Route path='/' element={<Home/>} />
// //             <Route path='/men' element={<Mens/>} />
// //             <Route path='/profile' element={<Profile/>} />
// //             <Route path='/women' element={<Womens/>} />
// //             <Route path='/kids' element={<Kids/>} />
// //             <Route path='/beauty' element={<Beauty/>} />
// //             <Route path='/genz' element={<GenZ/>} />
// //             <Route path='/cart' element={<Cart/>} />

// //             {/* products */}
// //             {/* auth */}
// //             <Route path='/login' element={<Login/>} />
// //             <Route path='/register' element={<Register/>} />
            
// //         </Routes>

// //         {/* admin,user,prosucts */}

// //         {/* auth->login,tegister */}
// //     </div>
// //   )
// // }

// // export default AllRoutes


// import React from 'react'
// import { Routes, Route } from 'react-router'

// import Home from '../pages/users/Home'
// import Mens from '../pages/users/Mens'
// import Womens from '../pages/users/Womens'
// import Kids from '../pages/users/Kids'
// import Beauty from '../pages/users/Beauty'
// import GenZ from '../pages/users/GenZ'
// import Profile from '../pages/users/Profile'
// import Cart from '../pages/users/Cart'

// import Login from '../pages/auth/Login'
// import Register from '../pages/auth/Register'

// const AllRoutes = () => {
//   return (
//     <Routes>

//       {/* Admin Routes */}


//       {/* User Routes */}
//       <Route path="/" element={<Home />} />
//       <Route path="/men" element={<Mens />} />
//       <Route path="/women" element={<Womens />} />
//       <Route path="/kids" element={<Kids />} />
//       <Route path="/beauty" element={<Beauty />} />
//       <Route path="/genz" element={<GenZ />} />
//       <Route path="/profile" element={<Profile />} />
//       <Route path="/cart" element={<Cart />} />

//       {/* Product Routes */}


//       {/* Authentication Routes */}
//       <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Register />} />

//     </Routes>
//   )
// }

// export default AllRoutes


import React from 'react'
import { Routes, Route } from 'react-router'

import Home from '../src/pages/users/Home'
import Mens from '../src/pages/users/Mens'
import Womens from '../src/pages/users/Womens'
import Kids from '../src/pages/users/Kids'
import GenZ from '../src/pages/users/GenZ'
import Profile from '../src/pages/users/Profile'
import Cart from '../src/pages/users/Cart'

import Login from '../src/pages/Login'
import Register from '../src/pages/Reg'
import Beauty from './pages/users/Beauty'

const AllRoutes = () => {
  return (
    <Routes>

      {/* Admin Routes */}

      {/* User Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/men" element={<Mens />} />
      <Route path="/women" element={<Womens />} />
      <Route path="/kids" element={<Kids />} />
      <Route path="/genz" element={<GenZ />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/cart" element={<Cart />} />
      <Route path='/beauty' element={<Beauty/>}/>

      {/* Product Routes */}

      {/* Authentication Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

    </Routes>
  )
}

export default AllRoutes