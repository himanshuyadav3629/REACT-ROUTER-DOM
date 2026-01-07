import React from 'react'
import { NavLink } from 'react-router-dom'

const Nav = () => {
  return (
    <div className='flex bg-gray-500 p-10 gap-10 text-3xl'>
        {/*
          Navigation links:
          - Use <Link> or <NavLink> from react-router-dom instead of <a> tags.
            <a> causes a full page reload which breaks the single-page app (SPA) behavior.
          - <Link> performs client-side navigation and preserves React state.
          - <NavLink> is a special Link that adds styling info for the "active" route.
            It receives an object with `isActive` allowing conditional styles or classes.
        */}
        <NavLink
          to="/"
          style={({ isActive }) => (isActive ? { color: 'red' } : { color: 'white' })}
        >
          Home
        </NavLink>
        <NavLink
          to="/courses"
          style={({ isActive }) => (isActive ? { color: 'red' } : { color: 'white' })}
        >
          Courses
        </NavLink>
        <NavLink
          to="/product"
          style={({ isActive }) => (isActive ? { color: 'red' } : { color: 'white' })}
        >
          Product
        </NavLink>

    </div>
  )
}

export default Nav