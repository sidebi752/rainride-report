function Button({ type = 'button', variant = 'primary', disabled = false, onClick, children }) {
  return (
    <button type={type} className={`button ${variant}`} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button