import { BrowserRouter, NavLink, Route, Routes } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ReportDetailPage from './pages/ReportDetailPage.jsx'
import ReportEditPage from './pages/ReportEditPage.jsx'
import ReportFormPage from './pages/ReportFormPage.jsx'
import ReportListPage from './pages/ReportListPage.jsx'
import { useReports } from './hooks/useReports.js'
import './App.css'

function App() {
  const { reports, status, addReport, updateReport, deleteReport } = useReports()

  return (
    <BrowserRouter>
      <nav className="site-nav">
        <NavLink to="/">홈</NavLink>
        <NavLink to="/reports" end>제보 목록</NavLink>
        <NavLink to="/reports/new">제보하기</NavLink>
      </nav>

      {status === 'loading' && <p>제보를 불러오는 중이에요...</p>}
      {status === 'error' && <p role="alert">제보를 불러오지 못했어요. 잠시 후 새로고침해 주세요.</p>}
      {status === 'success' && (
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/reports" element={<ReportListPage reports={reports} />} />
          <Route path="/reports/new" element={<ReportFormPage onAdd={addReport} />} />
          <Route path="/reports/:id" element={<ReportDetailPage reports={reports} onDelete={deleteReport} />} />
          <Route path="/reports/:id/edit" element={<ReportEditPage reports={reports} onUpdate={updateReport} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      )}
    </BrowserRouter>
  )
}

export default App