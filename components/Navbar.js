import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between h-12 items-center px-4' >
        <div className="logo font-bold text-lg">
            Fund-me...
        </div>
      <ul className='flex justify-between gap-4'>
        <li>Home</li>
        <li>About</li>
        <li>Projects</li>
        <li>SIgn in</li>
        <li>Login</li>
      </ul>
    </nav>
  )
}

export default Navbar
