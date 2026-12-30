import { Link } from 'react-router'

function EmptyState({ message, linkTo, linkText }) {
  return (
    <div className="state-message">
      <p>{message}</p>
      {linkTo && <p><Link to={linkTo}>{linkText}</Link></p>}
    </div>
  )
}

export default EmptyState