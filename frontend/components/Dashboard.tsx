'use client'

import { useState } from 'react'
import Profile from './Profile'
import Skills from './Skills'
import Projects from './Projects'
import Education from './Education'
import SocialLinks from './SocialLinks'
import ThemeSelector from './ThemeSelector'

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState('profile')

  const sections = {
    profile: <Profile />,
    skills: <Skills />,
    projects: <Projects />,
    education: <Education />,
    social: <SocialLinks />,
    theme: <ThemeSelector />
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-64 bg-white shadow-lg">
        <div className="p-4">
          <h2 className="text-xl font-bold">Dashboard</h2>
        </div>
        <nav className="mt-4">
          {Object.keys(sections).map(section => (
            <button
              key={section}
              onClick={() => setActiveSection(section)}
              className={`block w-full text-left p-4 hover:bg-gray-100 capitalize ${
                activeSection === section ? 'bg-blue-100' : ''
              }`}
            >
              {section}
            </button>
          ))}
        </nav>
      </div>
      <div className="flex-1 p-8">
        {sections[activeSection]}
      </div>
    </div>
  )
}
