function Loading({ message = '불러오는 중이에요...' }) {
  return <p className="state-message" role="status">{message}</p>
}

export default Loading