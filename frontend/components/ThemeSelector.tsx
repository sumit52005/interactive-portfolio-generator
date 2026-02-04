'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

const templates = [
  { id: 'minimal', name: 'Minimal Light', preview: 'bg-white text-gray-900' },
  { id: 'dark', name: 'Dark Developer', preview: 'bg-gray-900 text-white' },
  { id: 'gradient', name: 'Modern Gradient', preview: 'bg-gradient-to-br from-purple-600 to-blue-600 text-white' }
]

export default function ThemeSelector() {
  const [selectedTemplate, setSelectedTemplate] = useState('minimal')

  useEffect(() => {
    fetchTemplate()
  }, [])

  const fetchTemplate = async () => {
    try {
      const token = localStorage.getItem('token')
      const res = await axios.get('/api/user/template', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setSelectedTemplate(res.data.template || 'minimal')
    } catch (err) {
      console.error(err)
    }
  }

  const saveTemplate = async (template: string) => {
    try {
      const token = localStorage.getItem('token')
      await axios.put('/api/user/template', { template }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setSelectedTemplate(template)
      toast.success('Template updated successfully')
    } catch (err) {
      toast.error('Failed to update template')
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Choose Your Portfolio Template</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {templates.map((template) => (
          <div
            key={template.id}
            className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${
              selectedTemplate === template.id
                ? 'border-blue-500 shadow-lg'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => saveTemplate(template.id)}
          >
            <div className={`h-32 rounded-lg ${template.preview} flex items-center justify-center mb-4`}>
              <span className="text-lg font-medium">{template.name}</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">{template.name}</h3>
            <p className="text-gray-600 text-sm">
              {template.id === 'minimal' && 'Clean and professional design perfect for any industry.'}
              {template.id === 'dark' && 'Modern dark theme ideal for developers and tech professionals.'}
              {template.id === 'gradient' && 'Vibrant gradient design with contemporary styling.'}
            </p>
            {selectedTemplate === template.id && (
              <div className="mt-4 text-green-600 font-medium">✓ Selected</div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <h3 className="font-semibold mb-2">Preview Your Portfolio</h3>
        <p className="text-gray-600 mb-4">
          Your portfolio will be available at: <code className="bg-gray-200 px-2 py-1 rounded">/portfolio/yourusername</code>
        </p>
        <button
          onClick={() => window.open(`/portfolio/${localStorage.getItem('username') || 'preview'}`, '_blank')}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Preview Portfolio
        </button>
      </div>
    </div>
  )
}
