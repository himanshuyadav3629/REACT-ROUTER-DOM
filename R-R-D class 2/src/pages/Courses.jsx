import React from 'react'
import { Outlet } from 'react-router-dom'

const Courses = () => {
  return (
    <div className='flex justify-center mt-40 text-5xl'>
      COURSES PAGE
      {/*
        <Outlet /> is a placeholder where matched child routes are rendered.
        When App.jsx defines nested routes under '/courses', the matching child's
        element will render here. This lets the parent keep its layout while
        swapping nested content.
      */}
      <Outlet/>
    </div>
    
  )
}

export default Courses