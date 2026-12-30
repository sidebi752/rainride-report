function FormField({ id, label, error, children }) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <p className="error" role="alert">{error}</p>}
    </>
  )
}

export default FormField