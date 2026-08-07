import type { AnalyticsPoint, Automation, MediaItem, Platform, Post } from '@/types'

export const platforms: Platform[] = [
  { id: 'twitter', name: 'X / Twitter', handle: '@spacegrey', connected: true, followers: 12400, color: '#000000' },
  { id: 'linkedin', name: 'LinkedIn', handle: 'Spacegrey HQ', connected: true, followers: 8600, color: '#0A66C2' },
  { id: 'instagram', name: 'Instagram', handle: '@spacegrey.app', connected: true, followers: 22100, color: '#E4405F' },
  { id: 'facebook', name: 'Facebook', handle: 'Spacegrey', connected: true, followers: 9800, color: '#1877F2' },
  { id: 'tiktok', name: 'TikTok', handle: '@spacegrey', connected: false, followers: 0, color: '#010101' },
  { id: 'youtube', name: 'YouTube', handle: 'Spacegrey Channel', connected: true, followers: 5400, color: '#FF0000' },
  { id: 'threads', name: 'Threads', handle: '@spacegrey.app', connected: false, followers: 0, color: '#101010' },
  { id: 'pinterest', name: 'Pinterest', handle: 'Spacegrey', connected: false, followers: 0, color: '#E60023' },
]

export const posts: Post[] = [
  {
    id: 'post_001',
    content: 'Ship once. Publish everywhere. Social Media Auto-Poster keeps your brand consistent across every channel.',
    platforms: ['twitter', 'linkedin', 'instagram'],
    status: 'published',
    scheduledAt: null,
    publishedAt: '2026-08-05T09:00:00Z',
    engagement: { likes: 428, comments: 36, shares: 81, reach: 12400 },
    createdAt: '2026-08-04T14:20:00Z',
  },
  {
    id: 'post_002',
    content: 'New feature drop: AI caption suggestions tuned to each platform’s tone — LinkedIn professional, TikTok punchy, X concise.',
    platforms: ['linkedin', 'twitter'],
    status: 'scheduled',
    scheduledAt: '2026-08-07T15:30:00Z',
    publishedAt: null,
    engagement: { likes: 0, comments: 0, shares: 0, reach: 0 },
    createdAt: '2026-08-06T10:00:00Z',
  },
  {
    id: 'post_003',
    content: 'Behind the scenes: how we automate weekly content calendars for multi-brand teams without losing the human voice.',
    platforms: ['instagram', 'facebook', 'youtube'],
    status: 'scheduled',
    scheduledAt: '2026-08-08T12:00:00Z',
    publishedAt: null,
    engagement: { likes: 0, comments: 0, shares: 0, reach: 0 },
    createdAt: '2026-08-06T11:15:00Z',
  },
  {
    id: 'post_004',
    content: 'Draft: product launch teaser for Q3 — waiting on creative approval.',
    platforms: ['twitter', 'linkedin', 'facebook'],
    status: 'draft',
    scheduledAt: null,
    publishedAt: null,
    engagement: { likes: 0, comments: 0, shares: 0, reach: 0 },
    createdAt: '2026-08-06T08:40:00Z',
  },
  {
    id: 'post_005',
    content: 'Case study: 3x engagement after switching to timed multi-platform bursts instead of manual copy-paste.',
    platforms: ['linkedin'],
    status: 'published',
    scheduledAt: null,
    publishedAt: '2026-08-03T16:00:00Z',
    engagement: { likes: 912, comments: 74, shares: 155, reach: 18900 },
    createdAt: '2026-08-02T09:00:00Z',
  },
  {
    id: 'post_006',
    content: 'Weekend tips for creators: batch Monday’s posts on Sunday night — Auto-Poster handles the rest.',
    platforms: ['instagram', 'threads'],
    status: 'failed',
    scheduledAt: '2026-08-04T18:00:00Z',
    publishedAt: null,
    engagement: { likes: 0, comments: 0, shares: 0, reach: 0 },
    createdAt: '2026-08-04T12:00:00Z',
  },
  {
    id: 'post_007',
    content: 'Publishing now: summer campaign carousel across Instagram + Facebook.',
    platforms: ['instagram', 'facebook'],
    status: 'publishing',
    scheduledAt: '2026-08-06T16:00:00Z',
    publishedAt: null,
    engagement: { likes: 12, comments: 1, shares: 0, reach: 340 },
    createdAt: '2026-08-06T15:50:00Z',
  },
  {
    id: 'post_008',
    content: 'Thread: 7 automation rules every social team should enable in 2026.',
    platforms: ['twitter'],
    status: 'published',
    scheduledAt: null,
    publishedAt: '2026-08-01T11:00:00Z',
    engagement: { likes: 1204, comments: 98, shares: 310, reach: 45200 },
    createdAt: '2026-07-31T17:00:00Z',
  },
]

export const automations: Automation[] = [
  {
    id: 'auto_001',
    name: 'Blog → Social burst',
    trigger: 'New blog published via webhook',
    action: 'Create drafted posts for X, LinkedIn, and Threads',
    platforms: ['twitter', 'linkedin', 'threads'],
    active: true,
    runs: 48,
  },
  {
    id: 'auto_002',
    name: 'Best-time publisher',
    trigger: 'Daily at optimal engagement window',
    action: 'Publish next queued post per connected platform',
    platforms: ['instagram', 'facebook', 'linkedin'],
    active: true,
    runs: 112,
  },
  {
    id: 'auto_003',
    name: 'Failed post retry',
    trigger: 'Post status becomes failed',
    action: 'Retry once after 15 minutes, then alert Slack',
    platforms: ['twitter', 'linkedin', 'instagram', 'facebook'],
    active: true,
    runs: 9,
  },
  {
    id: 'auto_004',
    name: 'Ugc reshare',
    trigger: 'Tagged mention with #Spacegrey',
    action: 'Queue reshare draft for approval',
    platforms: ['instagram', 'tiktok'],
    active: false,
    runs: 3,
  },
]

export const mediaLibrary: MediaItem[] = [
  { id: 'media_001', name: 'brand-reel.mp4', type: 'video', url: '/assets/hero-bg.mp4', size: '8.0 MB', uploadedAt: '2026-08-05T08:00:00Z' },
  { id: 'media_002', name: 'launch-teaser.mp4', type: 'video', url: '/assets/hero-bg.mp4', size: '8.0 MB', uploadedAt: '2026-08-04T14:20:00Z' },
  { id: 'media_003', name: 'product-loop.mp4', type: 'video', url: '/assets/hero-bg.mp4', size: '8.0 MB', uploadedAt: '2026-08-03T09:15:00Z' },
]

export const analyticsSeries: AnalyticsPoint[] = [
  { date: 'Mon', reach: 8200, engagement: 640, posts: 3 },
  { date: 'Tue', reach: 9100, engagement: 720, posts: 4 },
  { date: 'Wed', reach: 12400, engagement: 980, posts: 5 },
  { date: 'Thu', reach: 10200, engagement: 810, posts: 3 },
  { date: 'Fri', reach: 15800, engagement: 1240, posts: 6 },
  { date: 'Sat', reach: 7600, engagement: 520, posts: 2 },
  { date: 'Sun', reach: 6800, engagement: 410, posts: 2 },
]

export const platformBreakdown = [
  { name: 'Instagram', value: 34 },
  { name: 'LinkedIn', value: 22 },
  { name: 'X', value: 18 },
  { name: 'Facebook', value: 14 },
  { name: 'YouTube', value: 12 },
]
