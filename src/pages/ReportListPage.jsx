import { useState } from 'react'
import ReportCard from '../components/ReportCard.jsx'
import { reports } from '../data/reports.js'

const FILTERS = ['전체', '통행 가능', '주의', '통행 불가']

function ReportListPage() {
  const [filter, setFilter] = useState('전체')

  const visibleReports = reports.filter(
    (report) => filter === '전체' || report.status === filter
  )

  return (
    <main>
      <h1>제보 목록</h1>

      <div className="filters">
        {FILTERS.map((name) => (
          <button
            key={name}
            type="button"
            className="filter-button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <ul className="report-list">
        {visibleReports.map((report) => (
          <ReportCard key={report.id} report={report} />
        ))}
      </ul>
      {visibleReports.length === 0 && <p>해당하는 제보가 없습니다.</p>}
    </main>
  )
}

export default ReportListPage