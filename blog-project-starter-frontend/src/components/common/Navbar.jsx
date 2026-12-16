import React from 'react'
import "./Navbar.css"
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react';
import { signOut } from 'firebase/auth';

import { auth } from '../../config/firebase'; // Import the auth object from your Firebase config
function Navbar() {
    const navigate = useNavigate()
    const [Log, setLog] = useState(false)
    useEffect(() => {
      auth.onAuthStateChanged((user) => {
        if (user) {
          setLog(true)
          // User is signed in, you can access user information here
          console.log("User is signed in:", user);
          // You can also update your state or perform any other actions based on the user's authentication status
        } else {
          // User is signed out
          setLog(false)
          console.log("User is signed out");
          // You can redirect the user to the login page or perform any other actions as needed
        }
      });
    }, []);

   function logout() {
  signOut(auth).then(() => {
    navigate("/login")
  }).catch((error) => {
    console.log(error.message)
  })
}
  return (
    <div className='py-5 flex justify-between items-center'>
        <h2 className='text-2xl font-bold'>Personal</h2>
        <div className='flex items-center'>
            <Link className='list-none px-5' to={"/home"}>Home</Link>
            <Link className='list-none px-5' to={"/blogs"}>Blogs</Link>
            <Link className='list-none px-5'>About</Link>
            {
                Log? <button className='button-style hidden md:block' onClick={logout}> Logout</button>
            : <button className='button-style hidden md:block' onClick={()=>navigate("/login")}>Login</button>
            }
        </div>
    </div>
  )
}

export default Navbar