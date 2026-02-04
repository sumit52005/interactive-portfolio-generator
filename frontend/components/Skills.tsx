'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

export default function Skills() {
  const [skills, setSkills] = useState([{ name: '', level: 50 }])

  useEffect(() => {
    fetchSkills()
  }, [])

  const fetchSkills = async () => {
    try {
      const token = localStorage.getItem('token')
      const res = await axios.get('/api/user/skills', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setSkills(res.data.skills || [{ name: '', level: 50 }])
    } catch (err) {
      console.error(err)
    }
  }

  const addSkill = () => {
    setSkills([...skills, { name: '', level: 50 }])
  }

  const updateSkill = (index: number, field: string, value: string | number) => {
    const updatedSkills = [...skills]
    updatedSkills[index] = { ...updatedSkills[index], [field]: value }
    setSkills(updatedSkills)
  }

  const removeSkill = (index: number) => {
    setSkills(skills.filter((_, i) => i !== index))
  }

  const saveSkills = async () => {
    try {
      const token = localStorage.getItem('token')
      await axios.put('/api/user/skills', { skills }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      toast.success('Skills saved successfully')
    } catch (err) {
      toast.error('Failed to save skills')
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Skills</h2>
      <div className="space-y-6">
        {skills.map((skill, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center space-x-4">
              <input
                type="text"
                placeholder="Skill Name"
                value={skill.name}
                onChange={(e) => updateSkill(index, 'name', e.target.value)}
                className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="range"
                min="0"
                max="100"
                value={skill.level}
                onChange={(e) => updateSkill(index, 'level', parseInt(e.target.value))}
                className="w-32"
              />
              <span className="text-sm text-gray-600">{skill.level}%</span>
              <button
                onClick={() => removeSkill(index)}
                className="text-red-600 hover:text-red-800"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
        <div className="flex space-x-4">
          <button
            onClick={addSkill}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            Add Skill
          </button>
          <button
            onClick={saveSkills}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Save Skills
          </button>
        </div>
      </div>
    </div>
  )
}
