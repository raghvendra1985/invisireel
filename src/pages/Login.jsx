import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useSession } from '../context/useSession'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { startDemo, authAvailable } = useSession()

  const handleExplore = () => {
    startDemo()
    navigate('/dashboard')
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (!authAvailable) {
      setError('Account sign-in is not connected in this public prototype. Use the demo session instead.')
      setLoading(false)
      return
    }

    try {
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (loginError) throw loginError

      navigate('/dashboard')
    } catch (loginError) {
      if (loginError.message.includes('fetch')) {
        setError('Network error. Please check your internet connection and try again.')
      } else if (loginError.message.includes('Invalid API key')) {
        setError('Sign-in is unavailable because the connected project rejected the request.')
      } else if (loginError.message.includes('Invalid login credentials')) {
        setError('Invalid email or password. Please try again.')
      } else {
        setError(loginError.message || 'Login failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center">
              <span className="text-gray-900 font-bold text-lg">IR</span>
            </div>
            <span className="text-xl font-bold gradient-text">InvisiReel</span>
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Welcome back</h1>
          <p className="text-gray-300">
            {authAvailable
              ? 'Sign in to your account to continue creating'
              : 'This public demo uses a local prototype session instead of live accounts.'}
          </p>
        </div>

        <div className="card">
          {!authAvailable ? (
            <div className="space-y-4 text-center">
              <p className="text-gray-300 text-sm">
                Explore the dashboard, create flow, and editor with sample data. Nothing is uploaded or billed.
              </p>
              <button type="button" onClick={handleExplore} className="btn-primary w-full">
                Explore with sample data
              </button>
              <Link to="/" className="btn-secondary w-full inline-flex justify-center">
                Back to home
              </Link>
            </div>
          ) : (
            <>
              <form onSubmit={handleLogin} className="space-y-6">
                {error && (
                  <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-red-400 text-sm font-medium">Login Error</p>
                        <p className="text-red-400 text-sm mt-1">{error}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                    Email address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="input-field pl-10 w-full"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-white mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="input-field pl-10 pr-10 w-full"
                      placeholder="Enter your password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    'Sign in'
                  )}
                </button>
              </form>

              <div className="mt-6 text-center space-y-3">
                <p className="text-gray-300">
                  Don't have an account?{' '}
                  <Link to="/register" className="text-yellow-500 hover:text-yellow-400 font-medium">
                    Sign up for free
                  </Link>
                </p>
                <button type="button" onClick={handleExplore} className="text-sm text-gray-400 hover:text-white">
                  Or explore the prototype with sample data
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Login
