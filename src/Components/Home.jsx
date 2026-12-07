import React, { useEffect, useState } from 'react'
import Load from '../Load'
import { getData } from '../Codes'
import { useNavigate } from 'react-router'

const Home = ({ user, setUser }) => {
    const [summary, setSummary] = useState([])
    const navigate = useNavigate()
    useEffect(() => {
        getData("http://localhost:5000/table", `
     SELECT
     (select count(*) from passengers) as total_passangers,
     (select sum(amount) from receipts) as total_receipt,
     (select count(*) from tickets) as total_tickets;
     `, setSummary)
    }, [])
    const Logout = () => {
        localStorage.removeItem("user");
        // setUser("");
        navigate("/login")
    }
    { console.log(summary) }
    if (summary.length === 0 || !summary) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-3">
                <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-lg font-medium text-slate-500 animate-pulse">Loading please wait...</p>
            </div>
        )
    }
    return (
        <div className="p-8 sm:p-4 max-w-7xl mx-auto font-sans text-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-8 border-b border-slate-200/80">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                        Welcome Back,
                        <span className="animate-bounce inline-block">👋</span>
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">Halkan ka fiiri warbixinta guud ee systemka.</p>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-4 bg-slate-50 p-2 sm:p-3 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-3 pl-2">
                        <div className="w-10 h-10 bg-gradient-to-tr from-emerald-600 to-teal-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md shadow-emerald-500/20">
                            {user ? user.charAt(0).toUpperCase() : "U"}
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-semibold text-slate-800 leading-none mb-1">{user}</span>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-1 py-0.5 rounded-md w-max">
                                {localStorage.getItem("role")}
                            </span>
                        </div>
                    </div>
                    <button
                        onClick={Logout}
                        className="flex items-center gap-1.5 px-4 py-2 bg-white text-rose-600 hover:bg-rose-50 text-xs font-bold uppercase tracking-wider border border-rose-200 hover:border-rose-300 rounded-xl transition-all duration-200 active:scale-95 shadow-sm"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Logout
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 mb-8">
                <div className="p-6 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl text-white shadow-sm">
                    <h3 className="text-sm font-medium opacity-80">Total Passangers</h3>
                    <p className="text-3xl font-bold mt-2">{summary[0].total_passangers}</p>
                </div>
                <div className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm">
                    <h3 className="text-sm font-medium text-gray-500">Total Receipts</h3>
                    <p className="text-3xl font-bold text-gray-800 mt-2">$ {summary[0].total_receipt}</p>
                </div>
                <div className="p-6 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl text-white shadow-sm">
                    <h3 className="text-sm font-medium ">Total Tickets</h3>
                    <p className="text-3xl font-bold mt-2">{summary[0].total_tickets}</p>
                </div>
            </div>
            <Load view={"v_receipts"} tbl={"Receipts"} />
            {/* </div> */}
        </div>
    )
}

export default Home
