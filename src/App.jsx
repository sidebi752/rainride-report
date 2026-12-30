import { useState } from 'react'
import { BrowserRouter, NavLink, Route, Routes } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ReportDetailPage from './pages/ReportDetailPage.jsx'
import ReportFormPage from './pages/ReportFormPage.jsx'
import ReportListPage from './pages/ReportListPage.jsx'
import { reports as initialReports } from './data/reports.js'
import './App.css'

function App() {
  const [reports, setReports] = useState(initialReports)

  function addReport(newReport) {
    const time = new Date().toLocaleString('ko-KR', {
      dateStyle: 'short',
      timeStyle: 'short',
    })
    setReports([{ ...newReport, id: Date.now(), time }, ...reports])
  }

  return (
    <BrowserRouter>
      <nav className="site-nav">
        <NavLink to="/">홈</NavLink>
        <NavLink to="/reports" end>제보 목록</NavLink>
        <NavLink to="/reports/new">제보하기</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/reports" element={<ReportListPage reports={reports} />} />
        <Route path="/reports/new" element={<ReportFormPage onAdd={addReport} />} />
        <Route path="/reports/:id" element={<ReportDetailPage reports={reports} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App