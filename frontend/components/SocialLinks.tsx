'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

export default function SocialLinks() {
  const [socialLinks, setSocialLinks] = useState({
    github: '',
    linkedin: '',
    twitter: ''
  })

  useEffect(() => {
    fetchSocialLinks()
  }, [])

  const fetchSocialLinks = async () => {
    try {
      const token = localStorage.getItem('token')
      const res = await axios.get('/api/user/social-links', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setSocialLinks(res.data.socialLinks || { github: '', linkedin: '', twitter: '' })
    } catch (err) {
      console.error(err)
    }
  }

  const saveSocialLinks = async () => {
    try {
      const token = localStorage.getItem('token')
      await axios.put('/api/user/social-links', { socialLinks }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      toast.success('Social links saved successfully')
    } catch (err) {
      toast.error('Failed to save social links')
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Social Links</h2>
      <div className="space-y-4">
        <input
          type="url"
          placeholder="GitHub URL"
          value={socialLinks.github}
          onChange={(e) => setSocialLinks({ ...socialLinks, github: e.target.value })}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="url"
          placeholder="LinkedIn URL"
          value={socialLinks.linkedin}
          onChange={(e) => setSocialLinks({ ...socialLinks, linkedin: e.target.value })}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="url"
          placeholder="Twitter URL"
          value={socialLinks.twitter}
          onChange={(e) => setSocialLinks({ ...socialLinks, twitter: e.target.value })}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={saveSocialLinks}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Save Social Links
        </button>
      </div>
    </div>
  )
}
