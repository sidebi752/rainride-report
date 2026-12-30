import { NavLink } from 'react-router'

function SiteNav() {
  return (
    <nav className="site-nav">
            <NavLink to="/">홈</NavLink>
            <NavLink to="/reports" end>제보 목록</NavLink>
            <NavLink to="/reports/new">제보하기</NavLink>
    </nav>
  )
}

export default SiteNav