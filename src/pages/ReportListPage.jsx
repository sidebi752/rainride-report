import { useState } from 'react'
import EmptyState from '../components/EmptyState.jsx'
import FilterButtons from '../components/FilterButtons.jsx'
import ReportCard from '../components/ReportCard.jsx'

const FILTERS = ['전체', '통행 가능', '주의', '통행 불가']

function ReportListPage({ reports }) {
  const [filter, setFilter] = useState('전체')

  const visibleReports = reports.filter(
    (report) => filter === '전체' || report.status === filter
  )

  return (
    <main>
      <h1>제보 목록</h1>
      <FilterButtons options={FILTERS} value={filter} onChange={setFilter} />

      {visibleReports.length === 0 ? (
        <EmptyState message="해당하는 제보가 없습니다." linkTo="/reports/new" linkText="제보하러 가기" />
      ) : (
        <ul className="report-list">
          {visibleReports.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </ul>
      )}
    </main>
  )
}

export default ReportListPage