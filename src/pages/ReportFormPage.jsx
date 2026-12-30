import { useNavigate } from 'react-router'
import ReportForm from '../components/ReportForm.jsx'

function ReportFormPage({ onAdd }) {
  const navigate = useNavigate()

  async function handleSubmit(values) {
    const ok = await onAdd(values)
    if (ok) navigate('/reports')
    return ok
  }

  return (
    <main>
      <h1>제보하기</h1>
      <ReportForm submitLabel="등록하기" onSubmit={handleSubmit} />
    </main>
  )
}

export default ReportFormPage