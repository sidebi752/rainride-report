import { useEffect, useState } from 'react'
import { BrowserRouter, NavLink, Route, Routes } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ReportDetailPage from './pages/ReportDetailPage.jsx'
import ReportFormPage from './pages/ReportFormPage.jsx'
import ReportListPage from './pages/ReportListPage.jsx'
import { supabase } from './lib/supabaseClient.js'
import './App.css'

function toReport(row) {
  const time = new Date(row.created_at).toLocaleString('ko-KR', {
    dateStyle: 'short',
    timeStyle: 'short',
  })
  return { ...row, time }
}

function App() {
  const [reports, setReports] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    async function loadReports() {
      const { data, error } = await supabase
        .from('reports')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error(error)
        setStatus('error')
        return
      }
      setReports(data.map(toReport))
      setStatus('success')
    }

    loadReports()
  }, [])

  async function addReport(newReport) {
    const { data, error } = await supabase
      .from('reports')
      .insert(newReport)
      .select()
      .single()

    if (error) {
      console.error(error)
      return false
    }
    setReports([toReport(data), ...reports])
    return true
  }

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
          <Route path="/reports/:id" element={<ReportDetailPage reports={reports} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      )}
    </BrowserRouter>
  )
}

export default App