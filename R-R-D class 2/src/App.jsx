import React from 'react'
import Nav from './components/Nav'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Courses from './pages/Courses'
import Product from './pages/Product'
import Java from './Java'
import Python from './pages/Python'
import RandomCourses from './pages/RandomCourses'


/*
  React Router DOM — Class Notes:

  - React Router DOM contains two things:
    1) A library that provides routing components and hooks for React apps.
    2) A small integration that uses the browser history API to track navigation.

  - BrowserRouter:
    * Uses the HTML5 History API (pushState/popState) to keep URLs clean (no #).
    * Best for modern web apps, good for SEO when server is configured properly.

  - Types of routers:
    * BrowserRouter: uses history API; clean URLs (recommended for web).
    * HashRouter: older approach; uses URL hash (#) to emulate routes (eg /#/courses/1).
      Works without server setup but produces less friendly URLs and poor SEO.
    * MemoryRouter: keeps history in memory (useful for tests or non-browser envs).

  - Routes / Route (static vs dynamic):
    * Static route: exact path that always renders a specific component (e.g. '/about').
    * Dynamic route: includes params like ':id' or ':courseId'. Grab values with `useParams()`.

  - Nested routes and <Outlet />:
    * Parent <Route> can render a layout component that includes an <Outlet /> placeholder.
    * Child <Route>s are matched relative to parent and render into the parent's <Outlet />.
    * This pattern allows shared layout (header/sidebar) while swapping nested content.

  - Link vs NavLink vs anchor (<a>):
    * <a href="..."> triggers a full page reload — avoid in SPAs for internal navigation.
    * <Link to="..."> performs client-side navigation (no reload) and preserves state.
    * <NavLink> is like Link but exposes `isActive` so you can apply active styles/classes.

  - useParams():
    * Hook that returns an object of current route params, e.g. { courseId: 'react' }.
    * Use it in components rendered by dynamic routes to fetch/show data for that id.

  - Memory vs Hash vs Browser selection summary:
    * Use BrowserRouter for production web apps with server support.
    * Use HashRouter only when you cannot configure the server to support client-side routing.
    * Use MemoryRouter for tests or non-DOM environments.

  These notes should help students understand why each router API and component is used
  and when to prefer one approach over another.
*/

const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <Nav/>
      {/*
        <Routes> is a container for route definitions. It matches the current URL
        against its child <Route> elements and renders the matching one(s).
        Use <Route path="..." element={<Component/>} /> for static routes.
      */}
      <Routes>
        {/* STATIC ROUTES: fixed paths that render the specified component */}
        <Route path="/" element={<Home/>}/>

        <Route path='/product' element={<Product/>}/>

        {/*
          NESTED ROUTES (parent <Route> with child <Route>s):
          - The parent route renders a component (here `Courses`) that contains an <Outlet />.
          - Child routes (e.g. '/courses/java') are matched relative to the parent path
            and their element is rendered where the parent's <Outlet /> is placed.
          - This keeps parent layout (header, sidebar, etc.) while swapping only the nested part.
        */}
        <Route path='/courses' element={<Courses/>}>
          {/* child routes rendered into Courses' <Outlet /> */}
          <Route path='java' element={<Java/>}/>
          <Route path='python' element={<Python/>}/>

          {/*
            DYNAMIC NESTED ROUTE: use a URL parameter like :courseId to match many values.
            For a URL like '/courses/react', `useParams().courseId` inside the child component
            will equal 'react'. Dynamic routes are useful for pages that show data based on an id.
          */}
          <Route path=':courseId' element={<RandomCourses/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App