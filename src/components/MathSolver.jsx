import { motion } from 'framer-motion'
import { Calculator, History, Download } from 'lucide-react'
import { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

const MathSolver = () => {
  const [problem, setProblem] = useState('')
  const [solution, setSolution] = useState(null)
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState([])

  const solveProblem = async () => {
    if (!problem.trim()) {
      toast.error('Please enter a math problem')
      return
    }

    setLoading(true)
    try {
      const response = await axios.post('/api/math/solve', { problem })
      setSolution(response.data)
      
      // Add to history
      setHistory(prev => [{
        id: Date.now(),
        problem,
        solution: response.data,
        timestamp: new Date().toISOString()
      }, ...prev.slice(0, 9)]) // Keep last 10 items
      
      toast.success('Problem solved!')
    } catch (error) {
      toast.error('Failed to solve problem')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const mathSymbols = [
    '√', 'π', '∞', '∫', '∑', '±', '≠', '≤', '≥', '÷', '×', '^', '()', '[]', '{}'
  ]

  const quickProblems = [
    '2x + 5 = 13',
    '∫(x^2) dx from 0 to 2',
    'sin(π/2) + cos(0)',
    'd/dx (3x^2 + 2x - 5)',
    '√(16) + 4!'
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Math Solver</h1>
          <p className="text-gray-400">Step-by-step solutions for all math problems</p>
        </div>
        <Calculator className="w-12 h-12 text-cyan-400" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* Problem Input */}
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700">
            <label className="block text-white mb-4 text-lg font-semibold">
              Enter Math Problem
            </label>
            <textarea
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder="Example: Solve 2x + 5 = 13 or integrate x^2 dx..."
              className="w-full h-40 bg-gray-900 border border-gray-700 rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            
            {/* Math Symbols */}
            <div className="flex flex-wrap gap-2 mt-4">
              {mathSymbols.map((symbol, index) => (
                <button
                  key={index}
                  onClick={() => setProblem(prev => prev + symbol)}
                  className="px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
                >
                  {symbol}
                </button>
              ))}
            </div>

            {/* Quick Problems */}
            <div className="mt-6">
              <p className="text-gray-400 mb-3">Try these examples:</p>
              <div className="flex flex-wrap gap-2">
                {quickProblems.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => setProblem(example)}
                    className="px-4 py-2 bg-cyan-900/30 hover:bg-cyan-800/50 text-cyan-300 rounded-lg transition-colors text-sm"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>

            {/* Solve Button */}
            <button
              onClick={solveProblem}
              disabled={loading}
              className="mt-6 w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? 'Solving...' : 'Solve Problem'}
            </button>
          </div>

          {/* Solution Display */}
          {solution && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">Solution</h3>
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white transition-colors">
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="p-4 bg-gray-900/50 rounded-xl">
                  <div className="text-gray-400 text-sm mb-1">Problem:</div>
                  <div className="text-2xl font-mono text-white">{solution.expression || solution.problem}</div>
                </div>
                
                <div className="p-4 bg-gray-900/50 rounded-xl">
                  <div className="text-gray-400 text-sm mb-1">Result:</div>
                  <div className="text-3xl font-bold text-green-400">
                    {solution.result || 'See explanation below'}
                  </div>
                </div>
                
                {solution.steps && (
                  <div className="p-4 bg-gray-900/50 rounded-xl">
                    <div className="text-gray-400 text-sm mb-3">Steps:</div>
                    <ul className="space-y-2">
                      {solution.steps.map((step, index) => (
                        <li key={index} className="text-white flex items-start gap-3">
                          <span className="w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center text-xs">
                            {index + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {solution.aiResponse && (
                  <div className="p-4 bg-gray-900/50 rounded-xl">
                    <div className="text-gray-400 text-sm mb-3">AI Explanation:</div>
                    <div className="text-white prose prose-invert max-w-none">
                      {solution.aiResponse}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* History Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-6">
              <History className="w-6 h-6 text-cyan-400" />
              <h3 className="text-xl font-bold text-white">Recent Problems</h3>
            </div>
            
            <div className="space-y-4">
              {history.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No history yet</p>
              ) : (
                history.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-gray-900/50 rounded-xl hover:bg-gray-900 transition-colors cursor-pointer"
                    onClick={() => {
                      setProblem(item.problem)
                      setSolution(item.solution)
                    }}
                  >
                    <div className="text-white font-mono text-sm truncate mb-2">
                      {item.problem}
                    </div>
                    <div className="text-cyan-300 text-xs">
                      {new Date(item.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                ))
              )}
            </div>
            
            {history.length > 0 && (
              <button
                onClick={() => setHistory([])}
                className="w-full mt-4 px-4 py-2 bg-red-900/30 hover:bg-red-800/50 text-red-300 rounded-lg transition-colors"
              >
                Clear History
              </button>
            )}
          </div>

          {/* Math Tools */}
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700">
            <h3 className="text-xl font-bold text-white mb-4">Math Tools</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="p-4 bg-gray-900 hover:bg-gray-800 rounded-xl text-white transition-colors">
                Graphing Calculator
              </button>
              <button className="p-4 bg-gray-900 hover:bg-gray-800 rounded-xl text-white transition-colors">
                Matrix Solver
              </button>
              <button className="p-4 bg-gray-900 hover:bg-gray-800 rounded-xl text-white transition-colors">
                Unit Converter
              </button>
              <button className="p-4 bg-gray-900 hover:bg-gray-800 rounded-xl text-white transition-colors">
                Statistics
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default MathSolver