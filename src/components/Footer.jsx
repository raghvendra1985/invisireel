import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="border-t border-gray-800 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-white font-semibold">InvisiReel</p>
          <p className="text-gray-400 text-sm mt-1">
            Open-source interactive UI prototype. Nothing here renders, charges, or publishes a real video.
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <Link to="/templates" className="text-gray-300 hover:text-white">
            Templates
          </Link>
          <Link to="/pricing" className="text-gray-300 hover:text-white">
            Sample pricing
          </Link>
          <a
            href="https://github.com/raghvendra1985/invisireel"
            className="text-gray-300 hover:text-white"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
