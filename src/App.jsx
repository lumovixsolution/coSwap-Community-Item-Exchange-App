import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import MainLayout, { AuthLayout } from './layouts/MainLayout'
import Splash from './pages/Splash'
import Onboarding from './pages/Onboarding'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Categories from './pages/Categories'
import ItemDetails from './pages/ItemDetails'
import Wishlist from './pages/Wishlist'
import ChatList from './pages/ChatList'
import ChatScreen from './pages/ChatScreen'
import AddItem from './pages/AddItem'
import Notifications from './pages/Notifications'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import EditProfile from './pages/EditProfile'
import Settings from './pages/Settings'

function ProtectedRoute({ children }) {
  const { isAuthenticated, hasOnboarded } = useApp()
  const location = useLocation()

  if (!hasOnboarded) {
    return <Navigate to="/onboarding" replace state={{ from: location }} />
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  return children
}

function PublicOnly({ children }) {
  const { isAuthenticated } = useApp()
  if (isAuthenticated) return <Navigate to="/home" replace />
  return children
}

export default function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<Splash />} />

        <Route element={<AuthLayout />}>
          <Route
            path="/onboarding"
            element={
              <PublicOnly>
                <Onboarding />
              </PublicOnly>
            }
          />
          <Route
            path="/login"
            element={
              <PublicOnly>
                <Login />
              </PublicOnly>
            }
          />
          <Route
            path="/register"
            element={
              <PublicOnly>
                <Register />
              </PublicOnly>
            }
          />
        </Route>

        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/home" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/items/:id" element={<ItemDetails />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/chat" element={<ChatList />} />
          <Route path="/chat/:id" element={<ChatScreen />} />
          <Route path="/add-item" element={<AddItem />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/edit" element={<EditProfile />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppProvider>
  )
}
