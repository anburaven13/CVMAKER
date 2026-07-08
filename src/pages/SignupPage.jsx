import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { PageTransition } from '../components/layout/PageTransition'

export function SignupPage() {
  const { signUp, signInWithGoogle, demoSignIn, isDemo } = useAuth()
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signUp(email, password, fullName)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageTransition className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md glass-strong rounded-3xl p-8"
      >
        <h1 className="font-display text-3xl font-bold gradient-text text-center">Create your future</h1>
        <p className="text-center text-slate-500 mt-2 mb-8">Join FutureCV AI</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button type="submit" loading={loading} className="w-full">
            Create Account
          </Button>
        </form>

        <Button variant="secondary" className="w-full mt-4" onClick={() => signInWithGoogle().catch((e) => setError(e.message))}>
          Sign up with Google
        </Button>
        {isDemo && (
          <Button variant="ghost" className="w-full mt-2" onClick={() => { demoSignIn(); navigate('/dashboard') }}>
            Try Demo Mode
          </Button>
        )}

        <p className="text-center text-sm mt-6 text-slate-500">
          Have an account?{' '}
          <Link to="/login" className="text-cyan-500 font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </motion.div>
    </PageTransition>
  )
}
