export const Inp = ({ typ, nam, plc, val, setVal }) => {
     return (
          <input type={typ} name={nam} placeholder={plc} value={val} onChange={(e) => setVal(e.target.value)} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all placeholder:text-gray-400" />
     )
}

export const Btn = ({ text, method }) => {
     return (
          <button onClick={method} className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-xl shadow-sm transition-colors">{text}</button>
     )
}

export const DropDown = ({ data, nam, val, setVal }) => {
     if (!data || data.length === 0) return (
          <select className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-400 focus:outline-none">
               <option value="">choose option</option>
               <option value="">loading please wait</option>
          </select>
     )
     return (
          <select name={nam} value={val} onChange={(e) => setVal(e.target.value)} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all">
               <option value="">choose options</option>
               {/* {console.log(data)} */}
               {
                    data.map((value, idx) => (
                         <option value={value.id} key={idx}>{value.info}</option>
                    ))
               }
          </select>
     )
}