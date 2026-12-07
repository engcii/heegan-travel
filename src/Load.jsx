import { useEffect } from "react"
import { useState } from "react"
import { getData } from "./Codes"
import Register from "./Components/Register"
import Table from "./Components/Table"

const Load = ({ tbl, view }) => {
    const [form, setForm] = useState([])
    const [data, setData] = useState([])
    const [isModalOpen, setIsModalOpen] = useState(false)

    useEffect(() => {
        getData("http://localhost:5000/table", `select * from ${view}`, setData)
        getData("http://localhost:5000/table", `select * from table_info where table_name='${tbl}'`, setForm)
    }, [data])
    // {console.log(form)}
    
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800 capitalize">{tbl} Management</h1>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-medium shadow-sm transition-all flex items-center gap-2"
                >
                    + Add New {tbl}
                </button>
            </div>

            {/* {form.length > 0 ? <Register formFieds={form} /> : <p>Loading...</p>} */}
            <Table xog={data} />
            {isModalOpen && (
                <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all animate-fadeIn">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg border border-gray-100 overflow-hidden transform transition-all">
                        <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-gray-800 capitalize">Register New {tbl}</h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-gray-400 hover:text-gray-600 text-2xl font-semibold transition-colors"
                            >
                                &times;
                            </button>
                        </div>
                        <div className="p-6 max-h-[75vh] overflow-y-auto">
                            {form.length > 0 ? (
                                <Register formFieds={form} closeModal={() => setIsModalOpen(false)} />
                            ) : (
                                <p className="text-center text-gray-500">Loading form...</p>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Load