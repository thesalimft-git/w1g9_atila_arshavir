import './App.css'
import 'bootstrap-icons/font/bootstrap-icons.min.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Layout from './Layout'
import CartPage from './pages/CartPage'
import FavoritePage from './pages/FavoritePage'
import OrdersPage from './pages/OrdersPage'
import ContactUsPage from './pages/ContactUsPage'
import LoginPage from './pages/LoginPage'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/cart' element={<CartPage />} />
          <Route path='/favorite' element={<FavoritePage />} />
          <Route path='/orders' element={<OrdersPage />} />
          <Route path='/contact-us' element={<ContactUsPage />} />
          <Route path='/login' element={<LoginPage />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App

