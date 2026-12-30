import { Link, useParams } from 'react-router'
import { reports } from '../data/reports.js'

function ReportDetailPage() {
  const { id } = useParams()
  const report = reports.find((item) => item.id === Number(id))

  if (!report) {
    return (
      <main>
        <h1>제보를 찾을 수 없어요</h1>
        <p><Link to="/reports">목록으로 돌아가기</Link></p>
      </main>
    )
  }

  return (
    <main>
      <h1>{report.place}</h1>
      <p>상태: {report.status}</p>
      <p>원인: {report.cause}</p>
      <p>시간: {report.time}</p>
      <p>이용자 제보이며 공식 정보가 아닙니다.</p>
      <p><Link to="/reports">목록으로 돌아가기</Link></p>
    </main>
  )
}

export default ReportDetailPage