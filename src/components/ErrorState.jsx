import Button from './Button.jsx'

function ErrorState({ message, onRetry }) {
  return (
    <div className="state-message" role="alert">
      <p>{message}</p>
      {onRetry && <Button onClick={onRetry}>다시 시도</Button>}
    </div>
  )
}

export default ErrorState