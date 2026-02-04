import { motion } from 'framer-motion'

interface PortfolioData {
  hero: {
    name: string
    role: string
    bio: string
  }
  skills: Array<{ name: string; level: number }>
  projects: Array<{ title: string; description: string; github: string; live: string }>
  education: Array<{ degree: string; institution: string; year: string }>
  socialLinks: {
    github: string
    linkedin: string
    twitter: string
  }
}

interface MinimalTemplateProps {
  data: PortfolioData
}

export default function MinimalTemplate({ data }: MinimalTemplateProps) {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="py-20 px-8 text-center"
      >
        <h1 className="text-5xl font-bold mb-4">{data.hero.name}</h1>
        <p className="text-xl text-gray-600 mb-6">{data.hero.role}</p>
        <p className="text-lg max-w-2xl mx-auto">{data.hero.bio}</p>
      </motion.section>

      {/* Skills Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="py-16 px-8 bg-gray-50"
      >
        <h2 className="text-3xl font-bold text-center mb-12">Skills</h2>
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {data.skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl">⚡</span>
              </div>
              <p className="font-medium">{skill.name}</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Projects Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="py-16 px-8"
      >
        <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <div className="flex space-x-4">
                {project.github && (
                  <a href={project.github} className="text-blue-600 hover:text-blue-800">
                    GitHub
                  </a>
                )}
                {project.live && (
                  <a href={project.live} className="text-green-600 hover:text-green-800">
                    Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Education Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="py-16 px-8 bg-gray-50"
      >
        <h2 className="text-3xl font-bold text-center mb-12">Education</h2>
        <div className="max-w-4xl mx-auto">
          {data.education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="mb-6"
            >
              <h3 className="text-xl font-bold">{edu.degree}</h3>
              <p className="text-gray-600">{edu.institution} - {edu.year}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="py-16 px-8 text-center"
      >
        <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
        <div className="flex justify-center space-x-6">
          {data.socialLinks.github && (
            <a href={data.socialLinks.github} className="text-gray-600 hover:text-gray-900 text-2xl">
              GitHub
            </a>
          )}
          {data.socialLinks.linkedin && (
            <a href={data.socialLinks.linkedin} className="text-gray-600 hover:text-gray-900 text-2xl">
              LinkedIn
            </a>
          )}
          {data.socialLinks.twitter && (
            <a href={data.socialLinks.twitter} className="text-gray-600 hover:text-gray-900 text-2xl">
              Twitter
            </a>
          )}
        </div>
      </motion.section>
    </div>
  )
}
