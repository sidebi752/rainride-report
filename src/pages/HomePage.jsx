import { Link } from 'react-router'

function HomePage() {
  return (
    <main>
      <h1>RainRide 제보</h1>
      <p>비 오는 날, 하천 자전거길 상태를 함께 나눠요.</p>
      <p>이용자 제보이며 공식 정보가 아닙니다.</p>
      <p><Link to="/reports">제보 보러 가기</Link></p>
    </main>
  )
}

export default HomePage