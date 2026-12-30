import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'

function ReportDetailPage({ reports, onDelete }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')
  const report = reports.find((item) => item.id === Number(id))

  if (!report) {
    return (
      <main>
        <h1>제보를 찾을 수 없어요</h1>
        <p><Link to="/reports">목록으로 돌아가기</Link></p>
      </main>
    )
  }

  async function handleDelete() {
    if (!window.confirm('이 제보를 삭제할까요? 되돌릴 수 없어요.')) return

    setError('')
    setDeleting(true)
    const ok = await onDelete(report.id)
    setDeleting(false)

    if (ok) {
      navigate('/reports')
    } else {
      setError('삭제하지 못했어요. 잠시 후 다시 눌러 주세요.')
    }
  }

  return (
    <main>
      <h1>{report.place}</h1>
      <p>상태: {report.status}</p>
      <p>원인: {report.cause}</p>
      <p>시간: {report.time}</p>
      <p>이용자 제보이며 공식 정보가 아닙니다.</p>

      <div className="actions">
        <Link to={`/reports/${report.id}/edit`}>수정</Link>
        <button type="button" onClick={handleDelete} disabled={deleting}>
          {deleting ? '삭제 중...' : '삭제'}
        </button>
      </div>
      {error && <p role="alert">{error}</p>}

      <p><Link to="/reports">목록으로 돌아가기</Link></p>
    </main>
  )
}

export default ReportDetailPage