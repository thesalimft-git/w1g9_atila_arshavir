import './App.css'
import 'bootstrap-icons/font/bootstrap-icons.min.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Layout from './Layout'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/cart' element='cart' />
          <Route path='/favorite' element='favorite' />
          <Route path='/orders' element='orders' />
          <Route path='/contact-us' element='contact-us' />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App

