import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

const DEMO_USER = {
  id: 'demo-user',
  email: 'demo@futurecv.ai',
  user_metadata: { full_name: 'Demo User' },
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  // In our new Vercel backend, demo mode is active if we can't reach the API or it's not configured
  // But we will try to fetch /api/auth/me first.
  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => {
        if (!res.ok) throw new Error('Not authenticated')
        return res.json()
      })
      .then(data => {
        setUser(data.user)
        setSession({ user: data.user })
        setLoading(false)
      })
      .catch(() => {
        // Fallback to demo session if local storage flag is set
        if (loadDemoSession()) {
          setUser(DEMO_USER)
          setSession({ user: DEMO_USER })
        }
        setLoading(false)
      })
  }, [])

  const signUp = async (email, password, fullName) => {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, fullName })
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Registration failed')
    
    setUser(data.user)
    setSession({ user: data.user })
    return data
  }

  const signIn = async (email, password) => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Login failed')
    
    setUser(data.user)
    setSession({ user: data.user })
    return data
  }

  const signInWithGoogle = async () => {
    alert("Google Sign-In is not currently supported in this custom Vercel backend. Please use email/password.");
    throw new Error("Google Sign-In disabled")
  }

  const signOut = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    localStorage.removeItem('futurecv_demo_session')
    setUser(null)
    setSession(null)
  }

  const demoSignIn = () => {
    localStorage.setItem('futurecv_demo_session', '1')
    setUser(DEMO_USER)
    setSession({ user: DEMO_USER })
    return { user: DEMO_USER }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        loading,
        isAuthenticated: !!user,
        isDemo: user?.id === 'demo-user', // Now derive isDemo from user instead of config flag
        signUp,
        signIn,
        signInWithGoogle,
        signOut,
        demoSignIn,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

function loadDemoSession() {
  return localStorage.getItem('futurecv_demo_session') === '1'
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
