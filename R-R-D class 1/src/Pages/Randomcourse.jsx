import React from 'react'
import { useParams } from 'react-router-dom'

const Randomcourse = ({courseId}) => {
  // useParams reads dynamic URL parameters from the current route.
  // For a route like '/courses/:courseId', useParams().courseId gives the value.
  let params = useParams()
  return (
    <div className='text-8xl flex justify-center p-8'>
        {params.courseId} COURSE PAGE
        
    </div>
  )
}

export default Randomcourse