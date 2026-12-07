const Table = ({ xog }) => {
     if (!xog || xog.length === 0) return <h1>please wait</h1>
     return (
          <div className="overflow-x-auto rounded-xl border border-gray-200">
               <table className="w-full text-left border-collapse bg-white">
                    <thead>
                         <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                              {Object.keys(xog[0]).map((head, i) => <th key={i} className="px-6 py-4">{head}</th>)}
                              <th className="px-6 py-4 text-right">Actions</th>
                         </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                         {
                              Object.values(xog).map((row, i) => (
                                   <tr key={i} className="hover:bg-gray-50/70 transition-colors">
                                        {Object.values(row).map((data, x) => <td key={x} className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{data}</td>)}
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                             <button className="text-blue-600 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors">
                                                  Update
                                             </button>
                                             <button className="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors">
                                                  Delete
                                             </button>
                                        </td>
                                   </tr>
                              ))
                         }
                    </tbody>
               </table>
          </div>
     )
}

export default Table