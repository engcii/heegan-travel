import Sidebar from './Sidebar'
import { Outlet } from 'react-router'
const DashboardLayout = ({ sidebars, user, setUser }) => {
    return (
        <div className="flex min-h-screen bg-gray-100">
            <Sidebar sides={sidebars} user={user} setUser={setUser} />
            <main className="flex-1 ml-60 p-8 transition-all duration-300">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 min-h-[calc(100vh-4rem)]">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}

export default DashboardLayout