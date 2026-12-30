import { Link } from 'react-router'
import './ReportCard.css'

const STATUS_CLASS = {
  '통행 가능': 'ok',
  '주의': 'warn',
  '통행 불가': 'danger',
}

function ReportCard({ report }) {
  return (
    <li className="report-card">
      <h2><Link to={`/reports/${report.id}`}>{report.place}</Link></h2>
      <span className={`badge ${STATUS_CLASS[report.status]}`}>
        {report.status}
      </span>
      <p>원인: {report.cause}</p>
      <p>시간: {report.time}</p>
    </li>
  )
}

export default ReportCard