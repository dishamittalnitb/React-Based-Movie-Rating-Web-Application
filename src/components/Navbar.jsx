import React from 'react'
import Logo from '../MovieLogo.jpg'
import { Link } from 'react-router-dom'


const Navbar = () => {
  return (
    <div className='flex space-x-8 items-center pl-1  py-1 drop-shadow-lg ring-1 ring-neutral-700  bg-neutral-900 m-0'>
        <img className='w-[50px] h-[50px] rounded-xs' src={Logo} alt="Movie-Logo" />
        <Link to="/" className='text-[18px] font-bold font-mono'>Home</Link>
        <Link to="/watchlist" className='text-[18px] font-bold font-mono'>Watchlist</Link>

    </div>
  )
}

export default Navbar