import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Catalog from './pages/Catalog'
import Guides from './pages/Guides'
import Community from './pages/Community'
import AITools from './pages/AITools'
import Checkout from './pages/Checkout'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/catalog" element={<Catalog />} />
      <Route path="/guides" element={<Guides />} />
      <Route path="/community" element={<Community />} />
      <Route path="/ai-tools" element={<AITools />} />
      <Route path="/checkout" element={<Checkout />} />
    </Routes>
  )
}