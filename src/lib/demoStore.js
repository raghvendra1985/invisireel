import { SAMPLE_VIDEO_URL } from './config'

const SESSION_KEY = 'invisireel-demo-session'
const VIDEOS_KEY = 'invisireel-demo-videos'

export const DEMO_USER = {
  id: 'demo-visitor',
  email: 'visitor@prototype.invisireel',
  created_at: '2026-01-15T10:00:00.000Z',
  isDemo: true,
  user_metadata: {
    name: 'Demo visitor',
    full_name: 'Demo visitor',
    username: 'demo-visitor',
    bio: 'Exploring the InvisiReel interactive UI prototype.',
    website: '',
  },
}

const seedVideos = [
  {
    id: 'demo-video-welcome',
    user_id: DEMO_USER.id,
    title: 'Welcome to the prototype',
    description: 'Sample dashboard record. No video was rendered.',
    script:
      'This sample clip stands in for a generated video so you can click through the editor and dashboard.',
    voice_id: 'voice1',
    template: 'motivation',
    background_music: 'upbeat',
    status: 'completed',
    video_url: SAMPLE_VIDEO_URL,
    thumbnail_url: '',
    views: 128,
    created_at: '2026-01-18T09:30:00.000Z',
    updated_at: '2026-01-18T09:30:00.000Z',
  },
  {
    id: 'demo-video-processing',
    user_id: DEMO_USER.id,
    title: 'Simulated generation in progress',
    description: 'Placeholder row showing the processing state in the UI.',
    script: 'This record exists only to demonstrate the dashboard status labels.',
    voice_id: 'voice2',
    template: 'education',
    background_music: '',
    status: 'processing',
    video_url: '',
    thumbnail_url: '',
    views: 0,
    created_at: '2026-01-20T14:10:00.000Z',
    updated_at: '2026-01-20T14:10:00.000Z',
  },
]

function readVideos() {
  try {
    const raw = localStorage.getItem(VIDEOS_KEY)
    if (!raw) return [...seedVideos]
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return [...seedVideos]
    return parsed.map((video) => ({
      ...video,
      video_url:
        !video.video_url || String(video.video_url).includes('BigBuckBunny')
          ? SAMPLE_VIDEO_URL
          : video.video_url,
    }))
  } catch {
    return [...seedVideos]
  }
}

function writeVideos(videos) {
  localStorage.setItem(VIDEOS_KEY, JSON.stringify(videos))
}

export function hasDemoSession() {
  return localStorage.getItem(SESSION_KEY) === '1'
}

export function startDemoSession() {
  localStorage.setItem(SESSION_KEY, '1')
  if (!localStorage.getItem(VIDEOS_KEY)) {
    writeVideos(seedVideos)
  }
}

export function endDemoSession() {
  localStorage.removeItem(SESSION_KEY)
}

export function listDemoVideos() {
  return readVideos().sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  )
}

export function getDemoVideo(videoId) {
  return readVideos().find((video) => video.id === videoId) ?? null
}

export function saveDemoVideo(video) {
  const videos = readVideos().filter((item) => item.id !== video.id)
  writeVideos([video, ...videos])
  return video
}

export function updateDemoVideo(videoId, patch) {
  const videos = readVideos()
  const next = videos.map((video) =>
    video.id === videoId
      ? { ...video, ...patch, updated_at: new Date().toISOString() }
      : video
  )
  writeVideos(next)
  return next.find((video) => video.id === videoId) ?? null
}

export function deleteDemoVideo(videoId) {
  writeVideos(readVideos().filter((video) => video.id !== videoId))
}
