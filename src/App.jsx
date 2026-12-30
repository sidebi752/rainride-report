import { useState } from 'react'
import ReportCard from './components/ReportCard.jsx'
import './App.css'

const reports = [
  { id: 1, place: 'A 징검다리', status: '통행 불가', cause: '침수', time: '오늘 14:30' },
  { id: 2, place: 'B 보행교', status: '주의', cause: '결빙', time: '오늘 15:00' },
  { id: 3, place: 'C 둔치 구간', status: '통행 가능', cause: '없음', time: '오늘 16:00' },
  { id: 4, place: 'D 기찻길', status: '주의', cause: '열차 정상 운행', time: '오늘 17:00' },
]

const FILTERS = ['전체', '통행 가능', '주의', '통행 불가']

function App() {
  const [filter, setFilter] = useState('전체')

  const visibleReports = reports.filter(
    (report) => filter === '전체' || report.status === filter
  )

  return (
    <main>
      <h1>RainRide 제보</h1>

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

export default App