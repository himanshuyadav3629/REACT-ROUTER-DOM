import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <div className='flex p-8 justify-between items-center bg-red-800 text-4xl'>
        <h2>NAVBAR</h2>
        <div className="alllinks flex gap-10">
            {/*
              Use <Link> for navigation instead of <a>.
              <Link> performs client-side navigation (no full page reload)
              and keeps React state intact while updating the URL.
            */}
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/product">Product</Link>
        </div>
    </div>
  )
}

export default Nav