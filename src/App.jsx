import { Routes, Route, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import IDChecker from './pages/IDChecker'
import Orders from './pages/Orders'
import './index.css'

function App() {
  const location = useLocation()

  return (
    <Layout>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/checker" element={<IDChecker />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </Layout>
  )
}

export default App
