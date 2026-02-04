'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

export default function Profile() {
  const [profile, setProfile] = useState({
    name: '',
    role: '',
    bio: ''
  })

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token')
      const res = await axios.get('/api/user/profile', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setProfile(res.data.hero || {})
    } catch (err) {
      console.error(err)
    }
  }

  const saveProfile = async () => {
    try {
      const token = localStorage.getItem('token')
      await axios.put('/api/user/profile', { hero: profile }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      toast.success('Profile saved successfully')
    } catch (err) {
      toast.error('Failed to save profile')
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Profile Details</h2>
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Full Name"
          value={profile.name}
          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          placeholder="Role/Title"
          value={profile.role}
          onChange={(e) => setProfile({ ...profile, role: e.target.value })}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Bio"
          value={profile.bio}
          onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 h-32"
        />
        <button
          onClick={saveProfile}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Save Profile
        </button>
      </div>
    </div>
  )
}
