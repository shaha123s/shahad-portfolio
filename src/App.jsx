import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import OdooPage from './pages/OdooPage'
import EditingPage from './pages/EditingPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/odoo" element={<OdooPage />} />
      <Route path="/editing" element={<EditingPage />} />
    </Routes>
  )
}

export default App