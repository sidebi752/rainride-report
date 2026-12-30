import { Link } from 'react-router'
import StatusBadge from './StatusBadge.jsx'
import './ReportCard.css'

function ReportCard({ report }) {
  return (
    <li className="report-card">
      <h2><Link to={`/reports/${report.id}`}>{report.place}</Link></h2>
      <StatusBadge status={report.status} />
      <p>원인: {report.cause}</p>
      <p>시간: {report.time}</p>
    </li>
  )
}

export default ReportCard