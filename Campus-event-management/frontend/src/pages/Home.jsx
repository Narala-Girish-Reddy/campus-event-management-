import React from 'react'
import { useAuth } from '../context/AuthContext.jsx'

function Home() {
  const {user}= useAuth()
  console.log(user)
  return (
    <div className='text-center mt-5'>
      <h1>Welcome to the Campus Event Management System</h1>
      {user ? (
        <p>Hello, {user.name}! You are logged in as a {user.role}.</p>
      ) : (
        <p>Please log in to access your account.</p>
      )}
    </div>
  )
}

export default Home