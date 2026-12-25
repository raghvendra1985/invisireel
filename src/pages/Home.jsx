import { useNavigate } from 'react-router-dom'
import { Play, Star, ArrowRight, Video, Mic, Music, Download, X } from 'lucide-react'
import { useState } from 'react'
import { SAMPLE_VIDEO_POSTER, SAMPLE_VIDEO_URL } from '../lib/config'
import { useSession } from '../context/useSession'

const Home = () => {
  const [showDemo, setShowDemo] = useState(false)
  const { startDemo } = useSession()
  const navigate = useNavigate()

  const handleWatchDemo = () => {
    setShowDemo(true)
  }

  const closeDemo = () => {
    setShowDemo(false)
  }

  const handleTryPrototype = () => {
    startDemo()
    navigate('/create')
  }

  const features = [
    {
      icon: Video,
      title: 'Script to storyboard UI',
      description: 'Walk through a multi-step create flow for title, script, voice, and style.'
    },
    {
      icon: Mic,
      title: 'Sample voice picker',
      description: 'Choose from mock voice cards. No ElevenLabs audio is generated.'
    },
    {
      icon: Music,
      title: 'Music and style controls',
      description: 'Preview how soundtrack and template choices would sit in the product UI.'
    },
    {
      icon: Download,
      title: 'Simulated export actions',
      description: 'Download and YouTube buttons show prototype notices instead of real files.'
    }
  ]

  const testimonials = [
    {
      name: 'Sample creator A',
      role: 'Placeholder quote',
      content: 'These cards show how social proof could look. They are sample copy, not customer reviews.',
      rating: 5
    },
    {
      name: 'Sample creator B',
      role: 'Placeholder quote',
      content: 'The homepage is a marketing layout for the prototype, not a live product with users.',
      rating: 5
    },
    {
      name: 'Sample creator C',
      role: 'Placeholder quote',
      content: 'Use the create flow to see the intended interaction, then treat every result as simulated.',
      rating: 5
    }
  ]

  const steps = [
    {
      number: '01',
      title: 'Enter a sample script',
      description: 'Write or paste text in the create form'
    },
    {
      number: '02',
      title: 'Pick voice and style',
      description: 'Select mock voices and template cards'
    },
    {
      number: '03',
      title: 'Watch a simulated result',
      description: 'The UI waits, then shows a sample clip'
    }
  ]

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cg fill=&quot;none&quot; fill-rule=&quot;evenodd&quot;%3E%3Cg fill=&quot;%23ffffff&quot; fill-opacity=&quot;0.02&quot;%3E%3Ccircle cx=&quot;30&quot; cy=&quot;30&quot; r=&quot;2&quot;/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <p className="inline-flex items-center px-3 py-1 rounded-full bg-yellow-500/15 text-yellow-400 text-sm font-semibold mb-6">
              Interactive UI prototype
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Explore a faceless video creator,
              <span className="gradient-text block">as a clickable prototype</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              InvisiReel is a frontend experiment. You can try the screens, forms, and dashboard.
              Video generation is simulated, and the preview uses sample footage.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button type="button" onClick={handleTryPrototype} className="btn-primary text-lg px-8 py-4 inline-flex items-center justify-center">
                Try the create flow
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
              <button
                className="btn-secondary text-lg px-8 py-4 flex items-center justify-center"
                onClick={handleWatchDemo}
              >
                <Play className="w-5 h-5 mr-2" />
                Watch sample clip
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Sample footage, not a generated video
            </h2>
            <p className="text-gray-300 text-lg">
              The player below uses a local sample clip so the layout can be reviewed.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="relative aspect-video bg-gray-700 rounded-2xl overflow-hidden border border-gray-600">
              <video
                className="w-full h-full object-cover"
                controls
                poster={SAMPLE_VIDEO_POSTER}
              >
                <source src={SAMPLE_VIDEO_URL} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="mt-6 text-center">
              <p className="text-gray-300 text-sm">
                This is a local placeholder clip for the prototype UI. InvisiReel does not render videos yet.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              How the prototype flow works
            </h2>
            <p className="text-gray-300 text-lg">
              Three steps from the intended product, wired to mock data
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-gray-900 font-bold text-xl">{step.number}</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                <p className="text-gray-300">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              What you can click through
            </h2>
            <p className="text-gray-300 text-lg">
              Real interface, simulated generation and publishing
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="card text-center">
                <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-6 h-6 text-gray-900" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-300 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Sample marketing cards
            </h2>
            <p className="text-gray-300 text-lg">
              Placeholder quotes for layout only. They are not real testimonials.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="card">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-gray-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-yellow-600 to-yellow-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready to click through the prototype?
          </h2>
          <p className="text-gray-800 text-lg mb-8">
            Start a local demo session with sample dashboard data. Nothing is uploaded or billed.
          </p>
          <button
            type="button"
            onClick={handleTryPrototype}
            className="bg-gray-900 text-white font-semibold py-4 px-8 rounded-lg hover:bg-gray-800 transition-colors duration-200 inline-flex items-center"
          >
            Open the create flow
            <ArrowRight className="w-5 h-5 ml-2" />
          </button>
        </div>
      </section>

      {showDemo && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={closeDemo}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
              aria-label="Close sample clip"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="aspect-video bg-gray-800 rounded-2xl overflow-hidden">
              <video
                className="w-full h-full object-cover"
                controls
                autoPlay
                poster={SAMPLE_VIDEO_POSTER}
              >
                <source src={SAMPLE_VIDEO_URL} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="mt-4 text-center">
              <h3 className="text-white text-lg font-semibold mb-2">Sample clip</h3>
              <p className="text-gray-300 text-sm">
                Local sample clip used so the prototype player has something to show.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home
