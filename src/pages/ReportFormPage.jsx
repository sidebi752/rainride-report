import { useState } from 'react'
import { useNavigate } from 'react-router'
import './ReportFormPage.css'

function ReportFormPage({ onAdd }) {
  const [form, setForm] = useState({ place: '', status: '', cause: '' })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const navigate = useNavigate()

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: '' })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const newErrors = {}
    if (form.place.trim() === '') newErrors.place = '장소를 입력해 주세요.'
        else if (form.place.trim().length < 2) newErrors.place = '장소는 최소 2글자 이상이어야 합니다.'
    if (form.status === '') newErrors.status = '상태를 골라 주세요.'
    if (form.cause.trim() === '') newErrors.cause = '원인을 입력해 주세요.'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setSaving(true)
    const ok = await onAdd({
        place: form.place.trim(),
        status: form.status,
        cause: form.cause.trim(),
    })
    setSaving(false)

    if (ok) {
        navigate('/reports')
    } else {
        setErrors({ save: '저장하지 못했어요. 잠시 후 다시 눌러 주세요.' })
    }
  }

  return (
    <main>
      <h1>제보하기</h1>
      <form className="report-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="place">장소</label>
        <input id="place" name="place" value={form.place} onChange={handleChange} />
        {errors.place && <p className="error" role="alert">{errors.place}</p>}

        <label htmlFor="status">상태</label>
        <select id="status" name="status" value={form.status} onChange={handleChange}>
          <option value="">골라 주세요</option>
          <option value="통행 가능">통행 가능</option>
          <option value="주의">주의</option>
          <option value="통행 불가">통행 불가</option>
        </select>
        {errors.status && <p className="error" role="alert">{errors.status}</p>}

        <label htmlFor="cause">원인</label>
        <input id="cause" name="cause" value={form.cause} onChange={handleChange} />
        {errors.cause && <p className="error" role="alert">{errors.cause}</p>}
        {errors.save && <p className="error" role="alert">{errors.save}</p>}
        <button type="submit" disabled={saving}>
            {saving ? '저장 중...' : '등록하기'}
        </button>
      </form>
    </main>
  )
}

export default ReportFormPage