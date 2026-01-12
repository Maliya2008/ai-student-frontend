import { motion } from 'framer-motion'
import { Brain, Calculator, FlaskConical, Users, BookOpen, Zap } from 'lucide-react'
import { useState, useEffect } from 'react'
import axios from 'axios'

const Dashboard = () => {
  const [stats, setStats] = useState({
    problemsSolved: 0,
    studyTime: 0,
    flashcardsCompleted: 0
  })

  const features = [
    {
      icon: <Calculator className="w-8 h-8" />,
      title: "Math Solver",
      description: "Step-by-step solutions for algebra, calculus, and more",
      color: "from-blue-500 to-cyan-500",
      path: "/math"
    },
    {
      icon: <FlaskConical className="w-8 h-8" />,
      title: "Science Helper",
      description: "Physics, Chemistry, Biology explanations",
      color: "from-green-500 to-emerald-500",
      path: "/science"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Study Rooms",
      description: "Collaborate with classmates in real-time",
      color: "from-purple-500 to-pink-500",
      path: "/study-room"
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Flashcards",
      description: "AI-generated study cards",
      color: "from-orange-500 to-red-500",
      path: "/flashcards"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Tutor",
      description: "24/7 personalized learning assistant",
      color: "from-indigo-500 to-purple-500",
      path: "/ai-tutor"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Quick Tools",
      description: "Summarizer, Plagiarism Checker, and more",
      color: "from-yellow-500 to-orange-500",
      path: "/tools"
    }
  ]

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">
          AI Student Assistant
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Your all-in-one intelligent learning companion powered by AI
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.entries(stats).map(([key, value], index) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700"
          >
            <div className="text-3xl font-bold text-white mb-2">
              {value}
            </div>
            <div className="text-gray-400 capitalize">
              {key.replace(/([A-Z])/g, ' $1')}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <motion.a
            key={feature.title}
            href={feature.path}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`bg-gradient-to-br ${feature.color} rounded-2xl p-6 cursor-pointer transform transition-all duration-300 hover:shadow-2xl hover:shadow-${feature.color.split('-')[1]}/20`}
          >
            <div className="text-white mb-4">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              {feature.title}
            </h3>
            <p className="text-gray-200">
              {feature.description}
            </p>
            <div className="mt-4 h-1 w-12 bg-white/30 rounded-full"></div>
          </motion.a>
        ))}
      </div>

      {/* Quick AI Chat */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700"
      >
        <h3 className="text-2xl font-bold text-white mb-4">
          Ask AI Tutor Anything
        </h3>
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Type your question here..."
            className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
          <button className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity">
            Ask
          </button>
        </div>
      </motion.div>
    </div>
  )
}

export default Dashboard