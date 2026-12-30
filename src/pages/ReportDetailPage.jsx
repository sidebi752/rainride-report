import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import Button from '../components/Button.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ErrorState from '../components/ErrorState.jsx'
import StatusBadge from '../components/StatusBadge.jsx'

function ReportDetailPage({ reports, onDelete }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')
  const report = reports.find((item) => item.id === Number(id))

  if (!report) {
    return (
      <main>
        <EmptyState message="제보를 찾을 수 없어요." linkTo="/reports" linkText="목록으로 돌아가기" />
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
      <StatusBadge status={report.status} />
      <p>원인: {report.cause}</p>
      <p>시간: {report.time}</p>
      <p>이용자 제보이며 공식 정보가 아닙니다.</p>

      <div className="actions">
        <Link to={`/reports/${report.id}/edit`}>수정</Link>
        <Button variant="danger-outline" onClick={handleDelete} disabled={deleting}>
          {deleting ? '삭제 중...' : '삭제'}
        </Button>
      </div>
      {error && <ErrorState message={error} />}

      <p><Link to="/reports">목록으로 돌아가기</Link></p>
    </main>
  )
}

export default ReportDetailPage