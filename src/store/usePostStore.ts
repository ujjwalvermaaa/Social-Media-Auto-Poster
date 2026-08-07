import { create } from 'zustand'
import {
  automations as seedAutomations,
  mediaLibrary as seedMedia,
  platforms as seedPlatforms,
  posts as seedPosts,
} from '@/data/demo'
import { generateId } from '@/lib/utils'
import type { Automation, MediaItem, Platform, PlatformId, Post, PostStatus } from '@/types'

type PostStore = {
  posts: Post[]
  platforms: Platform[]
  automations: Automation[]
  media: MediaItem[]
  addPost: (input: {
    content: string
    platforms: PlatformId[]
    status?: PostStatus
    scheduledAt?: string | null
  }) => void
  updatePostStatus: (id: string, status: PostStatus) => void
  deletePost: (id: string) => void
  togglePlatform: (id: PlatformId) => void
  toggleAutomation: (id: string) => void
}

export const usePostStore = create<PostStore>((set) => ({
  posts: seedPosts,
  platforms: seedPlatforms,
  automations: seedAutomations,
  media: seedMedia,
  addPost: ({ content, platforms, status = 'draft', scheduledAt = null }) =>
    set((state) => ({
      posts: [
        {
          id: generateId('post'),
          content,
          platforms,
          status,
          scheduledAt,
          publishedAt: status === 'published' ? new Date().toISOString() : null,
          engagement: { likes: 0, comments: 0, shares: 0, reach: 0 },
          createdAt: new Date().toISOString(),
        },
        ...state.posts,
      ],
    })),
  updatePostStatus: (id, status) =>
    set((state) => ({
      posts: state.posts.map((p) =>
        p.id === id
          ? {
              ...p,
              status,
              publishedAt: status === 'published' ? new Date().toISOString() : p.publishedAt,
            }
          : p,
      ),
    })),
  deletePost: (id) => set((state) => ({ posts: state.posts.filter((p) => p.id !== id) })),
  togglePlatform: (id) =>
    set((state) => ({
      platforms: state.platforms.map((p) =>
        p.id === id
          ? {
              ...p,
              connected: !p.connected,
              followers: !p.connected ? Math.floor(Math.random() * 8000) + 1000 : 0,
            }
          : p,
      ),
    })),
  toggleAutomation: (id) =>
    set((state) => ({
      automations: state.automations.map((a) =>
        a.id === id ? { ...a, active: !a.active } : a,
      ),
    })),
}))
