import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import PrototypeBanner from './components/PrototypeBanner'
import Footer from './components/Footer'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import CreateVideo from './pages/CreateVideo'
import VideoEditor from './pages/VideoEditor'
import Analytics from './pages/Analytics'
import Profile from './pages/Profile'
import Templates from './pages/Templates'
import Pricing from './pages/Pricing'
import Login from './pages/Login'
import Register from './pages/Register'
import NotFound from './pages/NotFound'
import LoadingSpinner from './components/LoadingSpinner'
import { useSession } from './context/useSession'

function App() {
  const { user, loading } = useSession()

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-900 flex flex-col">
        <PrototypeBanner />
        <Navbar user={user} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard user={user} />} />
            <Route path="/create" element={<CreateVideo user={user} />} />
            <Route path="/video-editor/:videoId" element={<VideoEditor user={user} />} />
            <Route path="/analytics" element={<Analytics user={user} />} />
            <Route path="/profile" element={<Profile user={user} />} />
            <Route path="/templates" element={<Templates />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
