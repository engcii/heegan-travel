import { useState } from "react";
import { Navigate, NavLink, useNavigate } from "react-router"
const Sidebar = ({ sides, user, setUser }) => {
    const navigate = useNavigate()
    const [openCategory, setOpenCategory] = useState("");

    const Logout = (e) => {
        e.preventDefault()
        localStorage.removeItem("user")
        setUser("");
        // Navigate("/login")
        navigate("/login")
    }
    // console.log(sides)
    const groupedSides = sides.reduce((acc, current) => {
        const category = current.category || "General";
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(current);
        return acc;
    }, {});

    const toggleCategory = (categoryName) => {
        if (openCategory === categoryName) {
            setOpenCategory("");
        } else {
            setOpenCategory(categoryName);
        }
    };

    // if (sides.length === 0 || !sides) return "laoding";
    return (
        <aside className="w-64 bg-slate-900 text-slate-400 fixed h-full left-0 top-0 flex flex-col shadow-xl z-20">
            <div className="p-6 border-b border-slate-800">
                <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
                    <span className="w-5 h-3 bg-emerald-500 rounded-full animate-pulse"></span>
                    TRAVEL SYSTEM
                </h2>
                Username: {user}
            </div>
            <nav className="flex-1 p-4 overflow-y-auto" >
                <ul className="space-y-1">
                    <li><NavLink to={"/"} end className={({ isActive }) =>
                        `flex items-center px-4 py-3 rounded-xl transition-all duration-200 ${isActive ? 'bg-emerald-600 text-white font-medium shadow-md shadow-emerald-900/30' : 'hover:bg-slate-800 hover:text-white'
                        }`
                    }>Home</NavLink></li>
                    {
                        Object.keys(groupedSides).map((categoryName, idx) => {
                            const isOpen = openCategory === categoryName;
                            return (
                                <div key={idx} className="space-y-1">
                                    <button
                                        onClick={() => toggleCategory(categoryName)}
                                        className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold uppercase tracking-wider transition-all duration-200 group ${isOpen
                                            ? 'bg-slate-800 text-white'
                                            : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                                            }`}
                                    >
                                        <span>{categoryName}</span>
                                        <svg
                                            className={`w-4 h-6 transition-transform duration-200 ${isOpen ? 'transform rotate-180 text-emerald-500' : 'group-hover:text-white'}`}
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-40 opacity-100 py-3' : 'max-h-0 opacity-0'}`}>
                                        <ul className="pl-4 border-l border-slate-800 space-y-1 ml-4">
                                            {groupedSides[categoryName].map((side, i) => (
                                                <li key={i}>
                                                    <NavLink
                                                        to={side.path}
                                                        className={({ isActive }) =>
                                                            `flex items-center px-4 py-2 rounded-lg transition-all duration-200 text-sm ${isActive
                                                                ? 'bg-emerald-600/20 text-emerald-400 font-medium'
                                                                : 'hover:bg-slate-800/60 hover:text-slate-200'
                                                            }`
                                                        }
                                                    >
                                                        {side.title}
                                                    </NavLink>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>)
                        })
                    }
                    <div className="pt-8 border-t border-slate-800/60">
                        <NavLink
                            to={"/login"}
                            end
                            onClick={Logout}
                            className="flex items-center px-4 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium text-rose-400 hover:bg-rose-500/10 hover:text-rose-300"
                        >
                            Logout
                        </NavLink>
                    </div>
                </ul>
            </nav>
            <div className="p-4 border-t border-slate-800 text-xs text-slate-500 text-center">
                © {new Date().getFullYear()} Ismail ICT
            </div>
        </aside >
    )
}

export default Sidebar

