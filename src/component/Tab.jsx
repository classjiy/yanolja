import { Routes, Route, NavLink } from 'react-router-dom'
import Musical from "./Musical";
import Theater from "./Theater";
import Exhibit from "./Exhibit";

const Tab = () => {
  return (
    <>
      <div className="tab">
        <div className="inner">
          <h2>HOT! 인기 공연/전시</h2>
          <div className="tab_btn">
            <NavLink to="/" activeClassName="active-link">뮤지컬</NavLink>
            <NavLink to="/Theater" activeClassName="active-link">연극</NavLink>
            <NavLink to="/Exhibit" activeClassName="active-link">전시/행사</NavLink>
          </div>
          <div className="tab_con">
            <Routes>
              <Route path='/' element={<Musical></Musical>}></Route>
              <Route path='/Theater' element={<Theater></Theater>}></Route>
              <Route path='/Exhibit' element={<Exhibit></Exhibit>}></Route>
            </Routes>
          </div>
        </div>
      </div>
    </>
  )
}
export default Tab;