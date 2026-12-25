import { Link } from 'react-router-dom'
import { useSession } from '../context/useSession'

const AuthGate = ({ title, description }) => {
  const { startDemo, authAvailable } = useSession()

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="card max-w-lg w-full text-center">
        <p className="text-yellow-500 text-sm font-semibold uppercase tracking-wide mb-3">
          Prototype screen
        </p>
        <h1 className="text-2xl font-bold text-white mb-3">{title}</h1>
        <p className="text-gray-300 mb-6">{description}</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button type="button" onClick={startDemo} className="btn-primary">
            Explore with sample data
          </button>
          {authAvailable ? (
            <Link to="/login" className="btn-secondary">
              Sign in
            </Link>
          ) : (
            <Link to="/" className="btn-secondary">
              Back to home
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default AuthGate
