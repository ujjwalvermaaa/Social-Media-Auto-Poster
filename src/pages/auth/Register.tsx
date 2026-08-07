import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { AuthShell } from '@/components/auth/AuthShell'
import { Button } from '@/components/ui/button'
import { Input, Label } from '@/components/ui/input'
import { useAuthStore } from '@/store/useAuthStore'

export default function Register() {
  const navigate = useNavigate()
  const { register, isAuthenticated } = useAuthStore()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (isAuthenticated) return <Navigate to="/app" replace />

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const ok = register(name, email, password)
    if (!ok) {
      setError('Fill in all fields to continue.')
      return
    }
    navigate('/app')
  }

  return (
    <AuthShell
      title="Open your workspace"
      subtitle="Connect networks and ship your first burst today."
      footer={
        <>
          Already posting?{' '}
          <Link to="/login" className="text-lime hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <Label className="text-white/70">Full name</Label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border-white/15 bg-white/5 text-white focus:border-teal-300/50 focus:ring-teal-400/20"
          />
        </div>
        <div>
          <Label className="text-white/70">Email</Label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border-white/15 bg-white/5 text-white focus:border-teal-300/50 focus:ring-teal-400/20"
          />
        </div>
        <div>
          <Label className="text-white/70">Password</Label>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border-white/15 bg-white/5 text-white focus:border-teal-300/50 focus:ring-teal-400/20"
          />
        </div>
        {error ? <p className="text-sm text-coral">{error}</p> : null}
        <Button type="submit" className="w-full" variant="lime">
          Create account
        </Button>
      </form>
    </AuthShell>
  )
}
