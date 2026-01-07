import React from 'react'
import { useParams } from 'react-router-dom'

const CourseDetail = ({courseId}) => {
    // useParams returns an object of URL params for dynamic routes.
    // Here it provides the :courseId param from the route '/courses/:courseId/details'.
    let params = useParams()
  return (
    <div className='text-8xl flex justify-center p-8'>
        {params.courseId} COURSE DETAIL PAGE
        
    </div>
  )
}

export default CourseDetail