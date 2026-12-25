import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="card max-w-lg w-full text-center">
        <p className="text-yellow-500 text-sm font-semibold uppercase tracking-wide mb-3">
          Prototype screen
        </p>
        <h1 className="text-2xl font-bold text-white mb-3">Page not found</h1>
        <p className="text-gray-300 mb-6">
          That route is not part of this interactive UI prototype.
        </p>
        <Link to="/" className="btn-primary inline-flex">
          Back to home
        </Link>
      </div>
    </div>
  )
}

export default NotFound
