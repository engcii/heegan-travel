import { useState } from "react"
import { Btn, Inp } from "./Controls"
import { sendData } from "../Codes"
import Combo from "./Combo"

const Register = ({ formFieds, closeModal }) => {
     const initialFormData = Object.fromEntries(
          formFieds.map(field => [field.key1, field.default_value || ""])
     )
     const [formData, setFormData] = useState(initialFormData)
     const [msg, setMsg] = useState("");
     // console.log(formData)
     const handleChange = (key, val) => {
          setFormData(prev => ({
               ...prev,
               [key]: val
          }))
     }

     const save = () => {
          const newData = { ...formData, oper: "insert" }
          setFormData(newData);
          // console.log(newData)
          sendData("http://localhost:5000/insert", newData, setMsg)
          setMsg("")
     }
     return (
          <div className="space-y-5">
               <div className="grid grid-cols-1 gap-4">
                    {
                         formFieds.map((field, i) => (
                              <div key={i} className="flex flex-col gap-1.5">
                                   <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">{field.label}</label>
                                   {field.type === "select" ?
                                        (
                                             <Combo sql={field.placeholder} name={field.magac} val={formData[field.key1]} setVal={(val) => handleChange(field.key1, val)} />
                                        ) :
                                        (
                                             <Inp typ={field.type} nam={field.magac} plc={field.placeholder} val={formData[field.key1] ?? ""} setVal={(val) => handleChange(field.key1, val)} />
                                        )

                                   }
                              </div>
                         ))

                    }
               </div>
               {/* <Btn text={"save"} method={save} /> */}
               {msg && (
                    <p className={`p-3 rounded-lg text-sm font-medium ${msg.toLowerCase().includes("inserted success") ? "bg-emerald-50 text-emerald-600" :"bg-red-50 text-red-600" }`}>
                         {msg}
                    </p>
               )}
               <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                    {closeModal && (
                         <button
                              type="button"
                              onClick={closeModal}
                              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
                         >
                              Cancel
                         </button>
                    )}
                    <Btn text={"Insert"} method={save} />
               </div>
          </div>
     )
}

export default Register