import { BrowserRouter, NavLink, Route, Routes } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ReportListPage from './pages/ReportListPage.jsx'
import './App.css'
import ReportDetailPage from './pages/ReportDetailPage.jsx'

function App() {
  return (
    <BrowserRouter>
      <nav className="site-nav">
        <NavLink to="/">홈</NavLink>
        <NavLink to="/reports">제보 목록</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/reports" element={<ReportListPage />} />
        <Route path="/reports/:id" element={<ReportDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App