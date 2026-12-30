import { useNavigate, useParams } from 'react-router'
import EmptyState from '../components/EmptyState.jsx'
import ReportForm from '../components/ReportForm.jsx'

function ReportEditPage({ reports, onUpdate }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const report = reports.find((item) => item.id === Number(id))

  if (!report) {
    return (
      <main>
        <EmptyState message="제보를 찾을 수 없어요." linkTo="/reports" linkText="목록으로 돌아가기" />
      </main>
    )
  }

  async function handleSubmit(values) {
    const ok = await onUpdate(report.id, values)
    if (ok) navigate(`/reports/${report.id}`)
    return ok
  }

  return (
    <main>
      <h1>제보 수정</h1>
      <ReportForm initialValues={report} submitLabel="수정하기" onSubmit={handleSubmit} />
    </main>
  )
}

export default ReportEditPage