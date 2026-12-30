const STATUS_CLASS = {
  '통행 가능': 'ok',
  '주의': 'warn',
  '통행 불가': 'danger',
}

function StatusBadge({ status }) {
  return <span className={`badge ${STATUS_CLASS[status]}`}>{status}</span>
}

export default StatusBadge