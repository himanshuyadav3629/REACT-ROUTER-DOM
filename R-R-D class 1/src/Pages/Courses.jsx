import React from 'react'
import { Link } from 'react-router-dom'

const Courses = () => {
  return (
    <div className='text-8xl flex flex-col items-center gap-40 justify-center p-8'>
        COURSES PAGE
        <br />
        {/* Links here navigate to nested/course-specific routes without reloading */}
        <Link to='/courses/java' >JAVA COURSE</Link>
        <Link to='/courses/python' >PYTHON COURSE</Link>
        
    </div>
  )
}

export default Courses