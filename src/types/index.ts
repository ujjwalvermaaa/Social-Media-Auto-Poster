export type PlatformId =
  | 'twitter'
  | 'linkedin'
  | 'instagram'
  | 'facebook'
  | 'tiktok'
  | 'youtube'
  | 'threads'
  | 'pinterest'

export type PostStatus = 'draft' | 'scheduled' | 'publishing' | 'published' | 'failed'

export type Platform = {
  id: PlatformId
  name: string
  handle: string
  connected: boolean
  followers: number
  color: string
}

export type Post = {
  id: string
  content: string
  platforms: PlatformId[]
  status: PostStatus
  scheduledAt: string | null
  publishedAt: string | null
  mediaUrl?: string
  engagement: {
    likes: number
    comments: number
    shares: number
    reach: number
  }
  createdAt: string
}

export type Automation = {
  id: string
  name: string
  trigger: string
  action: string
  platforms: PlatformId[]
  active: boolean
  runs: number
}

export type MediaItem = {
  id: string
  name: string
  type: 'image' | 'video' | 'carousel'
  url: string
  size: string
  uploadedAt: string
}

export type User = {
  id: string
  name: string
  email: string
  role: string
  avatar?: string
}

export type AnalyticsPoint = {
  date: string
  reach: number
  engagement: number
  posts: number
}
