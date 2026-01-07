import React from 'react'
import { useParams } from 'react-router-dom'

const RandomCourses = () => {
    // useParams reads dynamic parameters from the current matched route.
    // For a route defined as '/courses/:courseId', calling useParams()
    // returns { courseId: 'the-value-in-url' }. Use this to fetch or display
    // data for the specific course (e.g. load course details by id).
    const params = useParams()
    console.log(params.courseId)
  return (
    <div className='flex justify-center mt-40 text-5xl'>{params.courseId} PAGE</div>
  )
}

export default RandomCourses