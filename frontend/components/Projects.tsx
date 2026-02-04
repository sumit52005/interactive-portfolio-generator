'use client'

import { useState, useEffect } from 'react'
import axios from '../lib/axios'
import toast from 'react-hot-toast'

export default function Projects() {
  const [projects, setProjects] = useState([{ title: '', description: '', github: '', live: '' }])
  const [isLoading, setIsLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    setIsLoading(true)
    try {
      const res = await axios.get('/api/user/projects')
      setProjects(res.data.projects || [{ title: '', description: '', github: '', live: '' }])
    } catch (err: any) {
      console.error('Failed to fetch projects:', err)
      toast.error('Failed to load projects. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const addProject = () => {
    setProjects([...projects, { title: '', description: '', github: '', live: '' }])
  }

  const updateProject = (index: number, field: string, value: string) => {
    const updatedProjects = [...projects]
    updatedProjects[index] = { ...updatedProjects[index], [field]: value }
    setProjects(updatedProjects)
  }

  const removeProject = (index: number) => {
    setProjects(projects.filter((_, i) => i !== index))
  }

  const saveProjects = async () => {
    setIsSaving(true)
    try {
      await axios.put('/api/user/projects', { projects })
      toast.success('Projects saved successfully')
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to save projects. Please try again.'
      toast.error(errorMessage)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Projects</h2>
      <div className="space-y-6">
        {projects.map((project, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Project Title"
                value={project.title}
                onChange={(e) => updateProject(index, 'title', e.target.value)}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="url"
                placeholder="GitHub URL"
                value={project.github}
                onChange={(e) => updateProject(index, 'github', e.target.value)}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="url"
                placeholder="Live Demo URL"
                value={project.live}
                onChange={(e) => updateProject(index, 'live', e.target.value)}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <textarea
              placeholder="Project Description"
              value={project.description}
              onChange={(e) => updateProject(index, 'description', e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 mt-4 h-24"
            />
            <button
              onClick={() => removeProject(index)}
              className="mt-4 text-red-600 hover:text-red-800"
            >
              Remove Project
            </button>
          </div>
        ))}
        <div className="flex space-x-4">
          <button
            onClick={addProject}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            Add Project
          </button>
          <button
            onClick={saveProjects}
            disabled={isSaving}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            {isSaving ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Saving...
              </>
            ) : (
              'Save Projects'
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
