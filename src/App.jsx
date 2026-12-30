import { BrowserRouter, Route, Routes } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ReportDetailPage from './pages/ReportDetailPage.jsx'
import ReportEditPage from './pages/ReportEditPage.jsx'
import ReportFormPage from './pages/ReportFormPage.jsx'
import ReportListPage from './pages/ReportListPage.jsx'
import { useReports } from './hooks/useReports.js'
import './App.css'
import ErrorState from './components/ErrorState.jsx'
import Loading from './components/Loading.jsx'
import SiteNav from './components/SiteNav.jsx'

function App() {
  const { reports, status, addReport, updateReport, deleteReport } = useReports()

  return (
    <BrowserRouter>
      <SiteNav />

      {status === 'loading' && <Loading message="제보를 불러오는 중이에요..." />}
      {status === 'error' && (
        <ErrorState message="제보를 불러오지 못했어요." onRetry={() => window.location.reload()} />
      )}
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