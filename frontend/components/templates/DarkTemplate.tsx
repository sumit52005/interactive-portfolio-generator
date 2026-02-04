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

interface DarkTemplateProps {
  data: PortfolioData
}

export default function DarkTemplate({ data }: DarkTemplateProps) {
  return (
    <div className="min-h-screen bg-gray-900 text-white font-mono">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="py-20 px-8 bg-gradient-to-b from-gray-800 to-gray-900"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <span className="text-3xl">⚡</span>
          </motion.div>
          <h1 className="text-5xl font-bold mb-4 text-green-400">
            {data.hero.name}
          </h1>
          <p className="text-xl text-gray-300 mb-6">{data.hero.role}</p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">{data.hero.bio}</p>
        </div>
      </motion.section>

      {/* Skills Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="py-16 px-8 bg-gray-800"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-green-400">// Skills</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {data.skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-700 p-6 rounded-lg hover:bg-gray-600 transition-colors border border-gray-600"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-green-400 text-sm font-mono">0{index + 1}</span>
                  <span className="text-2xl">💻</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{skill.name}</h3>
                <div className="w-full bg-gray-600 rounded-full h-2 mb-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-400">{skill.level}%</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Projects Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="py-16 px-8 bg-gray-900"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-green-400">// Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition-colors border border-gray-700"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-green-400 text-sm font-mono">#{index + 1}</span>
                  <span className="text-xl">🚀</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="flex space-x-4">
                  {project.github && (
                    <a
                      href={project.github}
                      className="text-green-400 hover:text-green-300 transition-colors font-mono text-sm"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      git clone →
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      className="text-blue-400 hover:text-blue-300 transition-colors font-mono text-sm"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      live demo →
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Education Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="py-16 px-8 bg-gray-800"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-green-400">// Education</h2>
          <div className="space-y-6">
            {data.education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-6 p-6 bg-gray-700 rounded-lg border-l-4 border-green-500"
              >
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">🎓</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{edu.degree}</h3>
                  <p className="text-gray-300">{edu.institution}</p>
                  <p className="text-sm text-green-400 font-mono">{edu.year}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="py-16 px-8 bg-gray-900 text-center"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-green-400">// Contact</h2>
          <p className="text-xl text-gray-300 mb-8">
            Ready to build something amazing together?
          </p>
          <div className="flex justify-center space-x-8 mb-8">
            {data.socialLinks.github && (
              <motion.a
                href={data.socialLinks.github}
                className="text-3xl text-gray-400 hover:text-green-400 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                GitHub
              </motion.a>
            )}
            {data.socialLinks.linkedin && (
              <motion.a
                href={data.socialLinks.linkedin}
                className="text-3xl text-gray-400 hover:text-blue-400 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                LinkedIn
              </motion.a>
            )}
            {data.socialLinks.twitter && (
              <motion.a
                href={data.socialLinks.twitter}
                className="text-3xl text-gray-400 hover:text-blue-300 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                Twitter
              </motion.a>
            )}
          </div>
          <motion.button
            className="bg-green-500 text-black px-8 py-3 rounded-lg font-bold text-lg hover:bg-green-400 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Let's Connect
          </motion.button>
        </div>
      </motion.section>
    </div>
  )
}
