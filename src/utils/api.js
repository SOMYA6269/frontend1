// API Base URL - automatically detects production vs development
const getApiBaseUrl = () => {
  // Check if we have explicit API URL in env (highest priority)
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL
  }
  
  // Auto-detect: if on production domain, use production API
  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname
    // Production domain detection
    if (hostname === 'draganddrop.in' || hostname === 'www.draganddrop.in') {
      // Try subdomain first, fallback to same domain
      return 'https://api.draganddrop.in/api'
    }
  }
  
  // Default to localhost:5000 for development (safe port)
  return 'http://localhost:5000/api'
}

const API_BASE_URL = getApiBaseUrl()

// Log API URL in development for debugging
if (import.meta.env.DEV) {
  console.log('🔗 API Base URL:', API_BASE_URL)
}

export async function submitContactForm(data) {
  try {
    const response = await fetch(`${API_BASE_URL}/contact/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    const result = await response.json()
    
    if (!response.ok) {
      throw new Error(result.error || 'Failed to submit contact form')
    }

    return result
  } catch (error) {
    console.error('Contact form submission error:', error)
    throw error
  }
}

export async function submitRating(data) {
  try {
    const response = await fetch(`${API_BASE_URL}/ratings/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    const result = await response.json()
    
    if (!response.ok) {
      throw new Error(result.error || 'Failed to submit rating')
    }

    return result
  } catch (error) {
    console.error('Rating submission error:', error)
    throw error
  }
}

export async function getRatings(page = null, limit = 50) {
  try {
    const params = new URLSearchParams({ limit: limit.toString() })
    if (page) params.append('page', page)
    
    const response = await fetch(`${API_BASE_URL}/ratings/all?${params}`)
    const result = await response.json()
    
    if (!response.ok) {
      throw new Error(result.error || 'Failed to fetch ratings')
    }

    return result.ratings || []
  } catch (error) {
    console.error('Get ratings error:', error)
    return []
  }
}

