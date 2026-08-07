import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/types'

type AuthState = {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => boolean
  register: (name: string, email: string, password: string) => boolean
  logout: () => void
}

const DEMO_USER: User = {
  id: 'user_demo',
  name: 'Alex Morgan',
  email: 'demo@autoposter.io',
  role: 'Admin',
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (email, password) => {
        if (!email || !password) return false
        const user =
          email === DEMO_USER.email
            ? DEMO_USER
            : { id: 'user_local', name: email.split('@')[0], email, role: 'Member' }
        set({ user, isAuthenticated: true })
        return true
      },
      register: (name, email, password) => {
        if (!name || !email || !password) return false
        set({
          user: { id: 'user_new', name, email, role: 'Member' },
          isAuthenticated: true,
        })
        return true
      },
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    { name: 'smap-auth' },
  ),
)
