import React from 'react'
import Nav from './Components/Nav'
import { Route, Routes } from 'react-router-dom'
import Home from "./Pages/Home"
import About from './Pages/About'
import Courses from './Pages/Courses'
import Product from './Pages/Product'
import Java from './Pages/Java'
import Python from './Pages/Python'
import Randomcourse from './Pages/Randomcourse'
import CourseDetail from './Pages/CourseDetail'
import Error from "./Pages/Error"


const App = () => {
  return (

    <div>
{/* React Router DOM – Class 1
What is Routing?
In React, routing means deciding which UI (component) to show for a given URL.
Types of Routing
1 Routing is possible on both frontend and backend.
2 Frontend Routing (Client-side routing): Happens in the browser using libraries like React, Vue,
Angular. Example: React Router DOM.
3 Backend Routing (Server-side routing): Happens on the server using technologies like Express
and Node.
React as a Single Page Application (SPA)
1 Only one HTML page is loaded (index.html).
2 Page does not reload when moving between sections or components.
3 Content changes dynamically using JavaScript.
React Router DOM
1 React uses a third-party library called React Router DOM.
2 It allows URL-based navigation without page reload.
3 Mapping URLs to React components.
4 Creating dynamic routes.
Basic Path Knowledge
1 / → Home or first page component.
2 /about → About component.
Key Components
1 BrowserRouter: Wraps the app and enables routing (used in main.jsx).
2 Routes: Container for all Route components.
3 Route: Defines path and element (component to render).
Installation
npm i react-router-dom
Steps to Access React Router DOM
1 Install react-router-dom using npm.
2 Import BrowserRouter from react-router-dom in main.jsx.
3 Wrap with in main.jsx.
4 Use with path and element attributes.
Types of Routes
1 Static / Default Route
2 Nested Route
3 Dynamic Route
4 Nested Dynamic Route
Navigation
For redirection between pages, the Link tag is used instead of the anchor tag because anchor tags
reload the whole page */}


      <Nav />
      {/*
        <Routes> groups all <Route> elements. Routes looks at the current URL
        and renders the first matching <Route>.
      */}
      <Routes>
        {/* STATIC ROUTES: exact paths that always render the given component */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/product" element={<Product />} />

        {/* NESTED ROUTES: specific child paths under /courses */}
        <Route path='/courses/java' element={<Java />} />
        <Route path='/courses/python' element={<Python />} />

        {/* DYNAMIC ROUTES: use a URL parameter (e.g. :courseId).
           The dynamic value is available via the `useParams()` hook
           inside the rendered component (e.g. `Randomcourse`). */}
        <Route path='/courses/:courseId' element={<Randomcourse />} />

        {/* NESTED DYNAMIC ROUTE: combines nesting with dynamic params.
           Example URL: /courses/123/details */}
        <Route path='/courses/:courseId/details' element={<CourseDetail />} />
        {/* ERROR PAGES: when a user put a random route in URL which is not dynamic */}
        <Route path='*' element={<Error />} />
      </Routes>
    </div>
  )
}

export default App