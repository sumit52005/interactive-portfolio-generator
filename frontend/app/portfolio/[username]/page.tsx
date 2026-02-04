'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import axios from 'axios'
import MinimalTemplate from '../../components/templates/MinimalTemplate'
import DarkTemplate from '../../components/templates/DarkTemplate'
import GradientTemplate from '../../components/templates/GradientTemplate'

export default function PortfolioPage() {
  const params = useParams()
  const username = params.username as string
  const [portfolioData, setPortfolioData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchPortfolio()
  }, [username])

  const fetchPortfolio = async () => {
    try {
      const res = await axios.get(`/api/portfolio/${username}`)
      setPortfolioData(res.data)
    } catch (err) {
      setError('Portfolio not found')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (error || !portfolioData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Portfolio Not Found</h1>
          <p className="text-gray-600">The portfolio you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  const renderTemplate = () => {
    const template = portfolioData.template || 'minimal'

    switch (template) {
      case 'dark':
        return <DarkTemplate data={portfolioData} />
      case 'gradient':
        return <GradientTemplate data={portfolioData} />
      default:
        return <MinimalTemplate data={portfolioData} />
    }
  }

  return renderTemplate()
}
