import { useState, useEffect } from 'react'
import { Play, Download, Upload, Loader2, ArrowRight, ArrowLeft, Info } from 'lucide-react'
import { supabase, TABLES, VIDEO_STATUS } from '../lib/supabase'
import { SAMPLE_VIDEO_POSTER, SAMPLE_VIDEO_URL } from '../lib/config'
import { saveDemoVideo } from '../lib/demoStore'
import AuthGate from '../components/AuthGate'
import Notice from '../components/Notice'

const CreateVideo = ({ user }) => {
  const [step, setStep] = useState(1)
  const [generating, setGenerating] = useState(false)
  const [notice, setNotice] = useState('')

  const [script, setScript] = useState('')
  const [title, setTitle] = useState('')
  const [selectedVoice, setSelectedVoice] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState('')
  const [backgroundMusic, setBackgroundMusic] = useState('')

  const [voices, setVoices] = useState([])
  const [templates, setTemplates] = useState([])
  const [generatedVideo, setGeneratedVideo] = useState(null)

  useEffect(() => {
    const mockVoices = [
      { voice_id: 'voice1', name: 'Sarah', description: 'Clear and professional female voice', language: 'English', accent: 'American', labels: { accent: 'American' } },
      { voice_id: 'voice2', name: 'Mike', description: 'Deep and authoritative male voice', language: 'English', accent: 'British', labels: { accent: 'British' } },
      { voice_id: 'voice3', name: 'Emma', description: 'Friendly and approachable female voice', language: 'English', accent: 'Australian', labels: { accent: 'Australian' } },
      { voice_id: 'voice4', name: 'David', description: 'Warm and engaging male voice', language: 'English', accent: 'Canadian', labels: { accent: 'Canadian' } }
    ]
    setVoices(mockVoices)

    const mockTemplates = [
      { id: 'motivation', name: 'Motivation', description: 'Perfect for motivational content', category: 'Lifestyle' },
      { id: 'education', name: 'Education', description: 'Great for educational videos', category: 'Education' },
      { id: 'business', name: 'Business', description: 'Professional business content', category: 'Business' },
      { id: 'entertainment', name: 'Entertainment', description: 'Fun and engaging content', category: 'Entertainment' },
      { id: 'fitness', name: 'Fitness', description: 'Health and fitness content', category: 'Health' },
      { id: 'finance', name: 'Finance', description: 'Financial advice and tips', category: 'Finance' }
    ]
    setTemplates(mockTemplates)
  }, [])

  const handleGenerate = async () => {
    if (!script.trim() || !selectedVoice || !selectedTemplate) {
      setNotice('Please fill in the script, voice, and style before generating.')
      return
    }

    setGenerating(true)
    setNotice('')

    const videoRecord = {
      id: `demo-video-${Date.now()}`,
      user_id: user.id,
      title: title || 'Untitled Video',
      description: `${script.substring(0, 100)}${script.length > 100 ? '...' : ''}`,
      script,
      voice_id: selectedVoice,
      template: selectedTemplate,
      background_music: backgroundMusic,
      status: VIDEO_STATUS.COMPLETED,
      video_url: SAMPLE_VIDEO_URL,
      thumbnail_url: '',
      views: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    try {
      if (user.isDemo) {
        saveDemoVideo(videoRecord)
      } else {
        const { error } = await supabase
          .from(TABLES.VIDEOS)
          .insert({
            user_id: user.id,
            title: videoRecord.title,
            description: videoRecord.description,
            script: videoRecord.script,
            voice_id: videoRecord.voice_id,
            template: videoRecord.template,
            background_music: videoRecord.background_music,
            status: VIDEO_STATUS.PROCESSING
          })

        if (error) throw error
      }

      window.setTimeout(() => {
        setGeneratedVideo(videoRecord)
        setGenerating(false)
        setStep(4)
      }, 2500)
    } catch {
      setGenerating(false)
      setNotice('The prototype could not save this sample record. You can still review the simulated result.')
      window.setTimeout(() => {
        setGeneratedVideo(videoRecord)
        setStep(4)
      }, 2500)
    }
  }

  const handleDownload = () => {
    setNotice('Download is simulated in this prototype. The preview uses a local sample clip, not a rendered file.')
  }

  const handleUploadToYouTube = () => {
    setNotice('YouTube upload is not available. This prototype only demonstrates the button and review screen.')
  }

  if (!user) {
    return (
      <AuthGate
        title="Create flow"
        description="Start a local demo session to walk through the simulated video generator with sample voices and templates."
      />
    )
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4 mb-6">
          <div className="flex items-center">
            <Info className="w-5 h-5 text-yellow-500 mr-3" />
            <div>
              <h4 className="font-medium text-white mb-1">Simulated generation</h4>
              <p className="text-sm text-gray-300">
                Voices, templates, and the generate step are mock UI. After a short wait, the prototype shows sample footage.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Create a sample video</h1>
          <p className="text-gray-300">This form is interactive. The output is a prototype preview.</p>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                      step >= stepNumber ? 'bg-yellow-500 text-gray-900' : 'bg-gray-700 text-gray-300'
                    }`}
                  >
                    {stepNumber}
                  </div>
                  <span className="ml-2 text-sm font-medium text-white hidden sm:inline">
                    {['Script', 'Voice', 'Style', 'Review'][stepNumber - 1]}
                  </span>
                </div>
                {stepNumber < 4 && (
                  <div
                    className={`w-8 sm:w-12 h-0.5 mx-2 sm:mx-4 ${
                      step > stepNumber ? 'bg-yellow-500' : 'bg-gray-700'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Video Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  placeholder="Enter your video title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Script Content
                </label>
                <textarea
                  value={script}
                  onChange={(e) => setScript(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent h-32 resize-none"
                  placeholder="Write your script here... (Minimum 50 characters)"
                />
                <div className="flex justify-between items-center mt-2">
                  <span className="text-sm text-gray-400">
                    {script.length} characters
                  </span>
                  {script.length < 50 && (
                    <span className="text-sm text-red-400">
                      Minimum 50 characters required
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Video Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                >
                  <option value="">Select a category</option>
                  <option value="educational">Educational</option>
                  <option value="entertainment">Entertainment</option>
                  <option value="business">Business</option>
                  <option value="lifestyle">Lifestyle</option>
                  <option value="technology">Technology</option>
                </select>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => {
                    setNotice('')
                    setStep(2)
                  }}
                  disabled={script.length < 50 || !selectedCategory}
                  className="px-6 py-2 bg-yellow-500 text-gray-900 font-semibold rounded-md hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  Next: Choose Voice
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-white mb-4">
                  Select a sample voice
                </label>
                {notice && (
                  <div className="mb-4">
                    <Notice message={notice} onDismiss={() => setNotice('')} />
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {voices.map((voice) => (
                    <div
                      key={voice.voice_id}
                      onClick={() => setSelectedVoice(voice.voice_id)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                        selectedVoice === voice.voice_id
                          ? 'border-yellow-500 bg-yellow-500/10'
                          : 'border-gray-600 hover:border-gray-500'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-white">{voice.name}</h3>
                        <span className="text-sm text-gray-400">{voice.labels?.accent || 'Neutral'}</span>
                      </div>
                      <p className="text-sm text-gray-300 mb-3">{voice.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400">
                          {voice.language} • {voice.accent}
                        </span>
                        <button
                          type="button"
                          className="text-yellow-500 hover:text-yellow-400"
                          aria-label={`Preview ${voice.name} voice`}
                          onClick={(event) => {
                            event.stopPropagation()
                            setNotice('Voice preview is simulated. No audio is generated in this prototype.')
                          }}
                        >
                          <Play className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between">
                <button onClick={() => { setNotice(''); setStep(1) }} className="px-6 py-2 bg-gray-600 text-white font-semibold rounded-md hover:bg-gray-500 flex items-center">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </button>
                <button
                  onClick={() => {
                    setNotice('')
                    setStep(3)
                  }}
                  disabled={!selectedVoice}
                  className="px-6 py-2 bg-yellow-500 text-gray-900 font-semibold rounded-md hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  Next: Choose Style
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-white mb-4">
                  Select Video Style
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      onClick={() => setSelectedTemplate(template.id)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                        selectedTemplate === template.id
                          ? 'border-yellow-500 bg-yellow-500/10'
                          : 'border-gray-600 hover:border-gray-500'
                      }`}
                    >
                      <div className="aspect-video bg-gray-700 rounded-lg mb-3 flex items-center justify-center">
                        <Play className="w-8 h-8 text-yellow-500" />
                      </div>
                      <h3 className="font-semibold text-white mb-1">{template.name}</h3>
                      <p className="text-sm text-gray-300">{template.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Background Music
                </label>
                <select
                  value={backgroundMusic}
                  onChange={(e) => setBackgroundMusic(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                >
                  <option value="">No background music</option>
                  <option value="upbeat">Upbeat & Energetic</option>
                  <option value="calm">Calm & Relaxing</option>
                  <option value="dramatic">Dramatic & Intense</option>
                  <option value="fun">Fun & Playful</option>
                </select>
              </div>

              {notice && <Notice message={notice} onDismiss={() => setNotice('')} />}

              <div className="flex justify-between">
                <button onClick={() => { setNotice(''); setStep(2) }} className="px-6 py-2 bg-gray-600 text-white font-semibold rounded-md hover:bg-gray-500 flex items-center">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </button>
                <button
                  onClick={handleGenerate}
                  disabled={!selectedVoice || !selectedTemplate || generating}
                  className="px-6 py-2 bg-yellow-500 text-gray-900 font-semibold rounded-md hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  {generating ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Simulating generation...
                    </>
                  ) : (
                    <>
                      Simulate generation
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {step === 4 && generatedVideo && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Review the prototype result</h3>
                <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden mb-4">
                  <video className="w-full h-full object-cover" controls poster={SAMPLE_VIDEO_POSTER}>
                    <source src={SAMPLE_VIDEO_URL} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                    <span className="text-gray-300">Title:</span>
                    <span className="text-white font-medium">{generatedVideo.title}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                    <span className="text-gray-300">Category:</span>
                    <span className="text-white font-medium capitalize">{selectedCategory}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                    <span className="text-gray-300">Voice:</span>
                    <span className="text-white font-medium">
                      {voices.find(v => v.voice_id === selectedVoice)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                    <span className="text-gray-300">Style:</span>
                    <span className="text-white font-medium">
                      {templates.find(t => t.id === selectedTemplate)?.name}
                    </span>
                  </div>
                  {backgroundMusic && (
                    <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                      <span className="text-gray-300">Music:</span>
                      <span className="text-white font-medium capitalize">{backgroundMusic}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
                <div className="flex items-start">
                  <Info className="w-5 h-5 text-yellow-500 mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-white mb-1">Sample clip, not a render</h4>
                    <p className="text-sm text-gray-300">
                      The player shows a local sample clip so you can review the screen. No voiceover or edit was produced from your script.
                    </p>
                  </div>
                </div>
              </div>

              {notice && <Notice message={notice} onDismiss={() => setNotice('')} />}

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleDownload}
                  className="px-6 py-2 bg-yellow-500 text-gray-900 font-semibold rounded-md hover:bg-yellow-400 flex items-center justify-center"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Video
                </button>
                <button
                  onClick={handleUploadToYouTube}
                  className="px-6 py-2 bg-gray-600 text-white font-semibold rounded-md hover:bg-gray-500 flex items-center justify-center"
                >
                  <Upload className="w-5 h-5 mr-2" />
                  Upload to YouTube
                </button>
              </div>

              <div className="flex justify-center">
                <button
                  onClick={() => {
                    setStep(1)
                    setScript('')
                    setTitle('')
                    setSelectedVoice('')
                    setSelectedCategory('')
                    setSelectedTemplate('')
                    setBackgroundMusic('')
                    setGeneratedVideo(null)
                    setNotice('')
                  }}
                  className="text-yellow-500 hover:text-yellow-400 font-medium"
                >
                  Create Another Video
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CreateVideo
