// User types
export interface User {
  id: string
  email: string
  password_hash: string
  role: 'user' | 'developer' | 'admin'
  created_at: Date
  updated_at: Date
}

// Developer profile
export interface Developer {
  id: string
  user_id: string
  company_name: string
  website?: string
  bio?: string
  verified: boolean
  created_at: Date
  updated_at: Date
}

// Plugin metadata
export interface Plugin {
  id: string
  developer_id: string
  name: string
  description: string
  version: string
  format: 'VST3' | 'AU'
  price: number
  free: boolean
  published: boolean
  demo_url?: string
  thumbnail_url?: string
  downloads: number
  average_rating: number
  created_at: Date
  updated_at: Date
}

// Plugin file versions
export interface PluginVersion {
  id: string
  plugin_id: string
  version: string
  file_url: string
  file_size: number
  release_notes?: string
  uploaded_at: Date
}

// User reviews
export interface Review {
  id: string
  plugin_id: string
  user_id: string
  rating: number
  comment?: string
  helpful_count: number
  created_at: Date
  updated_at: Date
}

// Payment records
export interface Payment {
  id: string
  user_id: string
  plugin_id: string
  amount: number
  currency: string
  status: 'pending' | 'completed' | 'failed' | 'refunded'
  stripe_payment_id?: string
  stripe_customer_id?: string
  created_at: Date
  updated_at: Date
}

// Analytics
export interface PluginAnalytics {
  id: string
  plugin_id: string
  downloads: number
  views: number
  average_rating: number
  total_reviews: number
  updated_at: Date
}

// API Response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  pages: number
}

// Auth types
export interface JwtPayload {
  userId: string
  email: string
  role: 'user' | 'developer' | 'admin'
  iat?: number
  exp?: number
}

export interface RegisterRequest {
  email: string
  password: string
  isDeveloper?: boolean
  companyName?: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface PluginCreateRequest {
  name: string
  description: string
  version: string
  format: 'VST3' | 'AU'
  price: number
  demoUrl?: string
}

export interface PluginFilterOptions {
  search?: string
  format?: 'VST3' | 'AU'
  priceMin?: number
  priceMax?: number
  sort?: 'rating' | 'downloads' | 'newest' | 'price'
  page?: number
  limit?: number
}
