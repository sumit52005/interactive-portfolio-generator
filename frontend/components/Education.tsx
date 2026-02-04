'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

export default function Education() {
  const [education, setEducation] = useState([{ degree: '', institution: '', year: '' }])

  useEffect(() => {
    fetchEducation()
  }, [])

  const fetchEducation = async () => {
    try {
      const token = localStorage.getItem('token')
      const res = await axios.get('/api/user/education', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setEducation(res.data.education || [{ degree: '', institution: '', year: '' }])
    } catch (err) {
      console.error(err)
    }
  }

  const addEducation = () => {
    setEducation([...education, { degree: '', institution: '', year: '' }])
  }

  const updateEducation = (index: number, field: string, value: string) => {
    const updatedEducation = [...education]
    updatedEducation[index] = { ...updatedEducation[index], [field]: value }
    setEducation(updatedEducation)
  }

  const removeEducation = (index: number) => {
    setEducation(education.filter((_, i) => i !== index))
  }

  const saveEducation = async () => {
    try {
      const token = localStorage.getItem('token')
      await axios.put('/api/user/education', { education }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      toast.success('Education saved successfully')
    } catch (err) {
      toast.error('Failed to save education')
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Education</h2>
      <div className="space-y-6">
        {education.map((edu, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Degree/Certificate"
                value={edu.degree}
                onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Institution"
                value={edu.institution}
                onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Year"
                value={edu.year}
                onChange={(e) => updateEducation(index, 'year', e.target.value)}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              onClick={() => removeEducation(index)}
              className="mt-4 text-red-600 hover:text-red-800"
            >
              Remove Education
            </button>
          </div>
        ))}
        <div className="flex space-x-4">
          <button
            onClick={addEducation}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            Add Education
          </button>
          <button
            onClick={saveEducation}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Save Education
          </button>
        </div>
      </div>
    </div>
  )
}
