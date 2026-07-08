import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { PageTransition } from '../components/layout/PageTransition'

export function LoginPage() {
  const { signIn, signInWithGoogle, demoSignIn, isDemo } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signIn(email, password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = async () => {
    try {
      await signInWithGoogle()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDemo = () => {
    demoSignIn()
    navigate('/dashboard')
  }

  return (
    <PageTransition className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md glass-strong rounded-3xl p-8"
      >
        <h1 className="font-display text-3xl font-bold gradient-text text-center">Welcome back</h1>
        <p className="text-center text-slate-500 mt-2 mb-8">Sign in to FutureCV AI</p>

        {isDemo && (
          <p className="text-xs text-amber-600 dark:text-amber-400 bg-amber-500/10 rounded-lg p-3 mb-4 text-center">
            Demo mode — Supabase not configured. Use demo login.
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button type="submit" loading={loading} className="w-full">
            Sign In
          </Button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200 dark:border-slate-700" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="px-2 bg-transparent text-slate-500">or</span>
          </div>
        </div>

        <Button variant="secondary" className="w-full mb-3" onClick={handleGoogle}>
          Continue with Google
        </Button>
        {isDemo && (
          <Button variant="ghost" className="w-full" onClick={handleDemo}>
            Continue as Demo User
          </Button>
        )}

        <p className="text-center text-sm mt-6 text-slate-500">
          No account?{' '}
          <Link to="/signup" className="text-cyan-500 font-medium hover:underline">
            Sign up
          </Link>
        </p>
      </motion.div>
    </PageTransition>
  )
}
