import { createContext, useContext, useMemo, useState, useCallback, useEffect } from 'react'
import { currentUser as mockUser, notifications as mockNotifications } from '../data'

const AppContext = createContext(null)

const STORAGE_KEYS = {
  auth: 'ecoswap_auth',
  onboarded: 'ecoswap_onboarded',
  wishlist: 'ecoswap_wishlist',
  profile: 'ecoswap_profile',
}

const readJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function AppProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => readJSON(STORAGE_KEYS.auth, false))
  const [hasOnboarded, setHasOnboarded] = useState(() => readJSON(STORAGE_KEYS.onboarded, false))
  const [wishlist, setWishlist] = useState(() => readJSON(STORAGE_KEYS.wishlist, ['i1', 'i6', 'i11', 'i20']))
  const [user, setUser] = useState(() => readJSON(STORAGE_KEYS.profile, mockUser))
  const [notifications, setNotifications] = useState(mockNotifications)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.auth, JSON.stringify(isAuthenticated))
  }, [isAuthenticated])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.onboarded, JSON.stringify(hasOnboarded))
  }, [hasOnboarded])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist))
  }, [wishlist])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(user))
  }, [user])

  const login = useCallback((email) => {
    setUser((prev) => ({ ...prev, email: email || prev.email }))
    setIsAuthenticated(true)
  }, [])

  const register = useCallback((data) => {
    setUser((prev) => ({
      ...prev,
      name: data.name || prev.name,
      email: data.email || prev.email,
      username: data.username || prev.username,
    }))
    setIsAuthenticated(true)
    setHasOnboarded(true)
  }, [])

  const logout = useCallback(() => {
    setIsAuthenticated(false)
  }, [])

  const completeOnboarding = useCallback(() => {
    setHasOnboarded(true)
  }, [])

  const toggleWishlist = useCallback((itemId) => {
    setWishlist((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    )
  }, [])

  const isWishlisted = useCallback((itemId) => wishlist.includes(itemId), [wishlist])

  const markNotificationRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }, [])

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }, [])

  const updateProfile = useCallback((data) => {
    setUser((prev) => ({ ...prev, ...data }))
  }, [])

  const unreadCount = useMemo(() => notifications.filter((n) => !n.read).length, [notifications])

  const value = {
    isAuthenticated,
    hasOnboarded,
    user,
    wishlist,
    notifications,
    unreadCount,
    sidebarOpen,
    setSidebarOpen,
    login,
    register,
    logout,
    completeOnboarding,
    toggleWishlist,
    isWishlisted,
    markNotificationRead,
    markAllNotificationsRead,
    updateProfile,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
