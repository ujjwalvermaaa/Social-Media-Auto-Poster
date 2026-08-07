import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { AuthShell } from '@/components/auth/AuthShell'
import { Button } from '@/components/ui/button'
import { Input, Label } from '@/components/ui/input'
import { useAuthStore } from '@/store/useAuthStore'

export default function Login() {
  const navigate = useNavigate()
  const { login, isAuthenticated } = useAuthStore()
  const [email, setEmail] = useState('demo@autoposter.io')
  const [password, setPassword] = useState('demo1234')
  const [error, setError] = useState('')

  if (isAuthenticated) return <Navigate to="/app" replace />

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const ok = login(email, password)
    if (!ok) {
      setError('Enter email and password to continue.')
      return
    }
    navigate('/app')
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Drop into your publish command center."
      footer={
        <>
          New here?{' '}
          <Link to="/register" className="text-lime hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <Label className="text-white/70">Email</Label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border-white/15 bg-white/5 text-white placeholder:text-white/35 focus:border-teal-300/50 focus:ring-teal-400/20"
          />
        </div>
        <div>
          <Label className="text-white/70">Password</Label>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border-white/15 bg-white/5 text-white placeholder:text-white/35 focus:border-teal-300/50 focus:ring-teal-400/20"
          />
        </div>
        {error ? <p className="text-sm text-coral">{error}</p> : null}
        <Button type="submit" className="w-full" variant="lime">
          Sign in
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={() => {
            login('demo@autoposter.io', 'demo1234')
            navigate('/app')
          }}
        >
          Use demo account
        </Button>
      </form>
    </AuthShell>
  )
}
