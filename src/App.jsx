import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from "react-router"
import Home from "./Components/Home"
import Load from "./Load"
import { getData } from './Codes';
import DashboardLayout from './Components/DashboardLayout';
import ProtectedPage from './Components/ProtectedPage';
import Login from './Components/Login';

const App = () => {
  const [navs, setNavs] = useState([])
  const [user, setUser] = useState(localStorage.getItem("user") || "")
  // console.log(user)
  useEffect(() => {
    getData("http://localhost:5000/table", "SELECT path,title,view,category from sidebars where category != ''", setNavs)
  }, [])
  return (
    <div className="bg-gray-50 min-h-screen text-gray-800 antialiased">
      <Routes>
        <Route path='/login' element={<Login setUser={setUser} />} />
        {/* <Route path="/" element={<Navigate to="/login" />} /> */}
        <Route element={<ProtectedPage user={user} />}>
          <Route element={<DashboardLayout sidebars={navs} user={user} setUser={setUser} />}>
            <Route path="/" element={<Home user={user} setUser={setUser} />} />
            {
              navs.map((nav, x) => <Route key={x} path={nav.path} element={<Load key={nav.path} tbl={nav.title} view={nav.view} />} />)
            }
          </Route>
        </Route>
        <Route path="*" element={<div className="flex items-center justify-center h-screen text-2xl font-bold text-red-500">404 Page Not Found!</div>} />
      </Routes>
    </div>
  )
}

export default App