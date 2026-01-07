# React Router DOM — Class 1 & Class 2 Notes

This README collects all concepts covered in Class 1 and Class 2 about React Router DOM. Use it as a quick reference while exploring the sample project (nav, static routes, nested routes, dynamic routes, Outlet, Link/NavLink, hooks, router types).

---

## Table of Contents
- Overview
- Router Types
- BrowserRouter (how it works & when to use)
- Routes & Route (static, index, wildcard)
- Nested Routes & Outlet
- Dynamic Routes & useParams
- Link vs NavLink vs anchor (`<a>`)
- Programmatic navigation (useNavigate)
- Location & Search params (useLocation, useSearchParams)
- Active link styling (NavLink)
- Common gotchas & server config
- Example snippets

---

## Overview
React Router DOM is a routing library for React that enables client-side navigation, URL-driven UI, and nested route layouts. It integrates with the browser history API to update the URL without full page reloads.

---

## Router Types
- BrowserRouter
  - Uses HTML5 History API (pushState/popState).
  - Produces clean URLs (no `#`).
  - Recommended for modern web apps with server support.
- HashRouter
  - Uses the URL hash (`#/path`) to emulate routes.
  - Works without server configuration but URLs are less clean and SEO is worse.
- MemoryRouter
  - Keeps history in memory (useful for tests or non-DOM environments).

---

## BrowserRouter
- Wrap your app with `<BrowserRouter>` (typically in `main.jsx`) to enable browser-based routing.
- It listens to URL changes and provides routing context to `Routes` and hooks.
- Requires server configuration (fallback to index.html) for direct URL access.

---

## Routes & Route
- `<Routes>` is the container that matches the current location against child `<Route>`s.
- `<Route path="..." element={<Component/>} />` defines a route.
- Static route example:
  - `<Route path="/about" element={<About />} />`
- Index route:
  - `<Route index element={<Home />} />` inside a parent `Route` for default nested content.
- Wildcard (catch-all / 404):
  - `<Route path="*" element={<NotFound />} />`

---

## Nested Routes & Outlet
- Parent route renders layout component that contains `<Outlet />`.
- Child routes are defined as nested `<Route>` elements and render inside the parent's `<Outlet />`.
- Benefits: shared layout (header, sidebar) while swapping only nested area.
- Example:
  - Parent: `<Route path="/courses" element={<CoursesLayout/>}>`
  - Children: `<Route path="java" element={<Java/>} />`
  - Inside `CoursesLayout`:
    - `return (<div><Sidebar/><Outlet/></div>)`

---

## Dynamic Routes & useParams
- Define params using `:` in the path: `<Route path=":courseId" element={<Course/>} />`
- Access params in the rendered component:
  - `const { courseId } = useParams();`
- Useful for showing resource pages by id or slug.

---

## Link vs NavLink vs anchor (`<a>`)
- `<a href="...">` performs full page reload — avoid for internal navigation in SPAs.
- `<Link to="...">` performs client-side navigation (no reload), preserves React state.
- `<NavLink to="...">` is like `<Link>` but provides `isActive` (or `activeClassName` pattern)
  - Use the `style` or `className` props as functions: `style={({isActive}) => isActive ? activeStyle : null}`
  - Works for highlighting active navigation entries.

---

## Programmatic Navigation (useNavigate)
- `const navigate = useNavigate();`
- Navigate in code: `navigate('/path')`, `navigate(-1)` to go back.
- Useful after form submit, authentication, or conditional redirects.

---

## Location & Search Params
- `useLocation()` returns the current location object `{ pathname, search, hash, state }`.
- `useSearchParams()` helps read and set query parameters easily.

---

## Active Link Styling (NavLink)
- Use `NavLink` to apply styles when a route is active.
- Example:
  - `<NavLink to="/courses" className={({isActive}) => isActive ? 'active' : ''}>Courses</NavLink>`
- If styles are not applying:
  - Ensure `NavLink` is inside a router context (`BrowserRouter`).
  - Confirm CSS specificity and Tailwind/utility classes are not overridden.

---

## Common Gotchas & Server Config
- If you see a 404 when directly visiting nested routes, configure server to redirect all routes to `index.html`.
- Do not mix server-side rendered links (`<a>`) for internal navigation—use `<Link>` or `<NavLink>`.
- Avoid placing JSX block comments (`{/* ... */}`) outside JSX context; use JS comments above returns if needed.

---

## Example snippets

- Basic router setup (main.jsx):
```jsx
import { BrowserRouter } from 'react-router-dom'
import App from './App'

root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
```

- Routes + nested + dynamic (App.jsx):
```jsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/courses" element={<CoursesLayout/>}>
    <Route index element={<CoursesIndex/>} />
    <Route path="java" element={<Java/>} />
    <Route path=":courseId" element={<CourseDetail/>} />
  </Route>
  <Route path="*" element={<NotFound/>} />
</Routes>
```

- Accessing params:
```jsx
import { useParams } from 'react-router-dom'
const CourseDetail = () => {
  const { courseId } = useParams()
  // fetch/show data for courseId
}
```

- NavLink active class:
```jsx
<NavLink to="/courses" className={({isActive}) => isActive ? 'text-red-500' : 'text-white'}>
  Courses
</NavLink>
```

---

## Tips for students
- Start with BrowserRouter locally; learn nested routes and `<Outlet/>` patterns.
- Use `NavLink` for nav highlighting and `Link` for basic navigation.
- Practice dynamic routes with `useParams()` and programmatic navigation with `useNavigate()`.
- Test route behavior by refreshing pages and checking server fallback to `index.html`.

---

If you want, I can:
- Add this README to the project root and create a git commit.
- Add small runnable examples for each concept inside a `docs/` folder.
