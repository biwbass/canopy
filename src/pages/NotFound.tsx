import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div>
      <h1>404 — Page not found</h1>
      <p>
        The page you're looking for doesn't exist. <Link to="/">Go home</Link>
      </p>
    </div>
  )
}

export default NotFound