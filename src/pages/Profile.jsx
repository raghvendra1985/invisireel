import { useState } from 'react'
import { User, Mail, Calendar, Crown, Bell, Shield, CreditCard, Download } from 'lucide-react'
import { supabase } from '../lib/supabase'
import AuthGate from '../components/AuthGate'

const Profile = ({ user }) => {
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState('')
  const [profile, setProfile] = useState({
    full_name: user?.user_metadata?.full_name || '',
    username: user?.user_metadata?.username || '',
    bio: user?.user_metadata?.bio || '',
    website: user?.user_metadata?.website || '',
    notifications: {
      email: true,
      push: true,
      marketing: false
    }
  })
  const subscription = {
    plan: 'Sample Starter',
    status: 'prototype',
    nextBilling: 'Not billed',
    usage: {
      videos: 2,
      limit: 10,
      storage: 'Sample',
      limitStorage: 'Sample'
    }
  }

  const handleSaveProfile = async () => {
    setSaving(true)
    setNotice('')
    try {
      if (user.isDemo) {
        setNotice('Profile changes stay in this browser session for the prototype. No account was updated.')
        return
      }

      const { error } = await supabase.auth.updateUser({
        data: {
          full_name: profile.full_name,
          username: profile.username,
          bio: profile.bio,
          website: profile.website
        }
      })

      if (error) throw error
      setNotice('Profile updated.')
    } catch {
      setNotice('Could not update the profile.')
    } finally {
      setSaving(false)
    }
  }

  const handleExportData = () => {
    const data = {
      profile,
      subscription,
      note: 'Prototype export of local form values. This is not a production data dump.',
      exportDate: new Date().toISOString()
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'invisireel-prototype-data.json'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  if (!user) {
    return (
      <AuthGate
        title="Profile"
        description="Start a local demo session to review the prototype account settings screen."
      />
    )
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Profile Settings</h1>
          <p className="text-gray-300">Prototype account screen. Subscription details are sample UI.</p>
        </div>

        {notice && (
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 mb-6 text-sm text-gray-200">
            {notice}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="card">
              <div className="flex items-center mb-6">
                <User className="w-6 h-6 text-yellow-500 mr-3" />
                <h2 className="text-xl font-semibold text-white">Profile Information</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={profile.full_name}
                    onChange={(e) => setProfile({...profile, full_name: e.target.value})}
                    className="input-field w-full"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    value={profile.username}
                    onChange={(e) => setProfile({...profile, username: e.target.value})}
                    className="input-field w-full"
                    placeholder="Choose a username"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Bio
                  </label>
                  <textarea
                    value={profile.bio}
                    onChange={(e) => setProfile({...profile, bio: e.target.value})}
                    className="input-field w-full h-24 resize-none"
                    placeholder="Tell us about yourself..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Website
                  </label>
                  <input
                    type="url"
                    value={profile.website}
                    onChange={(e) => setProfile({...profile, website: e.target.value})}
                    className="input-field w-full"
                    placeholder="https://yourwebsite.com"
                  />
                </div>

                <button
                  onClick={handleSaveProfile}
                  disabled={saving}
                  className="btn-primary w-full"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center mb-6">
                <Bell className="w-6 h-6 text-yellow-500 mr-3" />
                <h2 className="text-xl font-semibold text-white">Notification Settings</h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-medium">Email Notifications</h3>
                    <p className="text-sm text-gray-300">Prototype toggle only</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={profile.notifications.email}
                      onChange={(e) => setProfile({
                        ...profile,
                        notifications: {...profile.notifications, email: e.target.checked}
                      })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-500"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-medium">Push Notifications</h3>
                    <p className="text-sm text-gray-300">Prototype toggle only</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={profile.notifications.push}
                      onChange={(e) => setProfile({
                        ...profile,
                        notifications: {...profile.notifications, push: e.target.checked}
                      })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-500"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-medium">Marketing Emails</h3>
                    <p className="text-sm text-gray-300">Prototype toggle only</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={profile.notifications.marketing}
                      onChange={(e) => setProfile({
                        ...profile,
                        notifications: {...profile.notifications, marketing: e.target.checked}
                      })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-500"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card">
              <div className="flex items-center mb-4">
                <Shield className="w-5 h-5 text-yellow-500 mr-2" />
                <h3 className="text-lg font-semibold text-white">Account Info</h3>
              </div>

              <div className="space-y-3">
                <div className="flex items-center text-sm">
                  <Mail className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="text-gray-300">{user.email}</span>
                </div>
                <div className="flex items-center text-sm">
                  <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="text-gray-300">
                    Joined {new Date(user.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center mb-4">
                <Crown className="w-5 h-5 text-yellow-500 mr-2" />
                <h3 className="text-lg font-semibold text-white">Subscription</h3>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Plan:</span>
                  <span className="text-white font-medium">{subscription.plan}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Status:</span>
                  <span className="text-yellow-400 font-medium">{subscription.status}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Billing:</span>
                  <span className="text-white">{subscription.nextBilling}</span>
                </div>

                <div className="pt-3 border-t border-gray-700">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300 text-sm">Sample usage:</span>
                    <span className="text-white text-sm">{subscription.usage.videos}/{subscription.usage.limit}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-yellow-500 h-2 rounded-full"
                      style={{width: `${(subscription.usage.videos / subscription.usage.limit) * 100}%`}}
                    ></div>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-secondary w-full text-sm"
                  onClick={() => setNotice('Billing is not connected. This button is part of the prototype UI.')}
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  Manage Subscription
                </button>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center mb-4">
                <Download className="w-5 h-5 text-yellow-500 mr-2" />
                <h3 className="text-lg font-semibold text-white">Data Export</h3>
              </div>

              <p className="text-sm text-gray-300 mb-4">
                Download the current prototype form values as JSON.
              </p>

              <button onClick={handleExportData} className="btn-secondary w-full text-sm">
                Export sample data
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
