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

interface GradientTemplateProps {
  data: PortfolioData
}

export default function GradientTemplate({ data }: GradientTemplateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 text-white font-sans">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="py-20 px-8 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-32 h-32 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-8 backdrop-blur-sm"
          >
            <span className="text-4xl">👋</span>
          </motion.div>
          <h1 className="text-6xl font-bold mb-4 text-white drop-shadow-lg">
            {data.hero.name}
          </h1>
          <p className="text-2xl mb-6 text-white text-opacity-90">{data.hero.role}</p>
          <p className="text-xl max-w-2xl mx-auto text-white text-opacity-80">{data.hero.bio}</p>
        </div>
      </motion.section>

      {/* Skills Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="py-16 px-8 bg-white bg-opacity-10 backdrop-blur-sm"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">Skills & Expertise</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {data.skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0, rotate: -10 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{ delay: index * 0.1, type: "spring" }}
                className="text-center p-6 bg-white bg-opacity-20 rounded-xl backdrop-blur-sm hover:bg-opacity-30 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-2xl text-white">🚀</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white">{skill.name}</h3>
                <div className="w-full bg-white bg-opacity-30 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-yellow-400 to-orange-500 h-3 rounded-full shadow-sm"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <p className="text-sm text-white text-opacity-80 mt-2">{skill.level}%</p>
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
        className="py-16 px-8 bg-gradient-to-r from-blue-600 to-purple-600"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">Amazing Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 hover:bg-opacity-20 transition-all duration-300 border border-white border-opacity-20"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white text-xl">💡</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{project.title}</h3>
                <p className="text-white text-opacity-90 mb-4">{project.description}</p>
                <div className="flex space-x-4">
                  {project.github && (
                    <a
                      href={project.github}
                      className="text-yellow-300 hover:text-yellow-200 transition-colors font-medium"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Code →
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      className="text-pink-300 hover:text-pink-200 transition-colors font-medium"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live →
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
        className="py-16 px-8 bg-white bg-opacity-10 backdrop-blur-sm"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">Journey & Education</h2>
          <div className="space-y-6">
            {data.education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-6 p-6 bg-white bg-opacity-20 backdrop-blur-sm rounded-xl"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <span className="text-white text-2xl">🎓</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{edu.degree}</h3>
                  <p className="text-white text-opacity-80">{edu.institution}</p>
                  <p className="text-sm text-white text-opacity-60">{edu.year}</p>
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
        className="py-16 px-8 bg-gradient-to-r from-purple-600 to-pink-600 text-center"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-white">Ready to Collaborate?</h2>
          <p className="text-xl text-white text-opacity-90 mb-8">
            Let's create something amazing together. I'm just a message away!
          </p>
          <div className="flex justify-center space-x-8 mb-8">
            {data.socialLinks.github && (
              <motion.a
                href={data.socialLinks.github}
                className="text-4xl text-white hover:text-yellow-300 transition-colors transform hover:scale-110"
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
                className="text-4xl text-white hover:text-blue-300 transition-colors transform hover:scale-110"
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
                className="text-4xl text-white hover:text-pink-300 transition-colors transform hover:scale-110"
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
            className="bg-white text-purple-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-opacity-90 transition-all duration-300 shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get In Touch
          </motion.button>
        </div>
      </motion.section>
    </div>
  )
}
