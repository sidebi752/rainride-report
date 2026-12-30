import { useState } from 'react'
import Button from './Button.jsx'
import ErrorState from './ErrorState.jsx'
import FormField from './FormField.jsx'
import './ReportForm.css'

const EMPTY_FORM = { place: '', status: '', cause: '' }

function ReportForm({ initialValues = EMPTY_FORM, submitLabel, onSubmit }) {
  const [form, setForm] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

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
    const ok = await onSubmit({
      place: form.place.trim(),
      status: form.status,
      cause: form.cause.trim(),
    })
    setSaving(false)

    if (!ok) {
      setErrors({ save: '저장하지 못했어요. 잠시 후 다시 눌러 주세요.' })
    }
  }

    return (
    <form className="report-form" onSubmit={handleSubmit} noValidate>
      <FormField id="place" label="장소" error={errors.place}>
        <input id="place" name="place" maxLength={50} value={form.place} onChange={handleChange} />
      </FormField>

      <FormField id="status" label="상태" error={errors.status}>
        <select id="status" name="status" value={form.status} onChange={handleChange}>
          <option value="">골라 주세요</option>
          <option value="통행 가능">통행 가능</option>
          <option value="주의">주의</option>
          <option value="통행 불가">통행 불가</option>
        </select>
      </FormField>

      <FormField id="cause" label="원인" error={errors.cause}>
        <input id="cause" name="cause" maxLength={200} value={form.cause} onChange={handleChange} />
      </FormField>

      {errors.save && <ErrorState message={errors.save} />}
      <Button type="submit" disabled={saving}>
        {saving ? '저장 중...' : submitLabel}
      </Button>
    </form>
  )
}

export default ReportForm