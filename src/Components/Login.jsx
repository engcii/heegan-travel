import { useState } from "react"
import { useNavigate } from "react-router"
import { Btn, Inp } from "./Controls"
const Login = ({ setUser }) => {
    const [username, setUsername] = useState("")
    const [pass, setPass] = useState("")
    const [msg, setMsg] = useState("")
    const navigate = useNavigate();
    const login = async () => {
        const response = await fetch("http://localhost:5000/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ user: username, pass: pass })
        });
        const result = await response.json();
        if (result.message === "success") {
            localStorage.setItem("role", result.role)
            localStorage.setItem("user", result.username)
            setUser(result.username)
            navigate("/")
        }
        else setMsg(result.message)
    }
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
            <div className="w-full max-w-md bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-2xl transition-all">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-emerald-500 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-emerald-500/20 mb-4 animate-pulse">
                        <span className="text-white text-2xl font-black">H</span>
                    </div>
                    <h2 className="text-2xl font-bold text-white tracking-wide">TRAVEL SYSTEM</h2>
                    <p className="text-xs text-slate-400 mt-1">Login Page</p>
                </div>
                <div className="space-y-5">
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Username :</label>
                        <Inp typ={"text"} nam={"txtuser"} plc={"enter user name"} val={username} setVal={setUsername} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Password :</label>
                        <Inp typ={"password"} nam={"txtuser"} plc={"enter password"} val={pass} setVal={setPass} />
                    </div>
                </div>
                {
                    msg && (
                        <div className={`p-3 rounded-xl text-xs font-medium text-center ${msg.toLowerCase().includes("success")
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                            : "bg-red-500/10 text-red-400 border border-red-500/20"

                            }`}>
                            {msg}
                        </div>
                    )
                }
                <button
                    onClick={login}
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl shadow-lg shadow-emerald-600/20 transition-all active:scale-[0.98] mt-2"
                >
                    Login
                </button>
                {/* <Btn text={"Login"} method={login} className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl shadow-lg shadow-emerald-600/20 transition-all active:scale-[0.98] mt-2" />
                <button onClick={login} >Login</button> */}
                {/* <Btn text={"Login"} method={login} className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl shadow-lg shadow-emerald-600/20 transition-all active:scale-[0.98] mt-2" /> */}
            </div>
        </div>
    )
}

export default Login