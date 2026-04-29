import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteEmployee } from "../features/employees/employeeSlice";
import { Link } from "react-router-dom";
import { FiEdit2, FiTrash2, FiEye, FiSearch, FiChevronLeft, FiChevronRight, FiPlus, FiX } from "react-icons/fi";

export default function Employees() {
  const employees = useSelector(state => state.employees.list);
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewEmployee, setViewEmployee] = useState(null);

  const itemsPerPage = 5;

  
  const filteredEmployees = employees.filter(emp => {
    if (!emp) return false;
    const safeName = emp.name || "";
    const safeDept = emp.department || "";
    return safeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
           safeDept.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentEmployees = filteredEmployees.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      dispatch(deleteEmployee(id));
     
      if (currentEmployees.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case "Active": return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "On Leave": return "bg-amber-100 text-amber-700 border-amber-200";
      case "Inactive": return "bg-rose-100 text-rose-700 border-rose-200";
      default: return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="animate-fade-in pb-10">
      
  
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Employee Details</h1>
        
        </div>
        <Link
          to="/add-employee"
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-indigo-600/20 transition-all transform hover:-translate-y-0.5"
        >
          <FiPlus size={18} />
          Add Employee
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        
      
        <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <div className="relative w-full max-w-md">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name or department..."
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1); 
              }}
            />
          </div>
        </div>

     
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-xs uppercase tracking-wider font-semibold">
                <th className="p-4 pl-6">Employee</th>
                <th className="p-4">Role & Dept</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {currentEmployees.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-8 text-center text-slate-500">
                    No employees found.
                  </td>
                </tr>
              ) : (
                currentEmployees.map(emp => {
                  if (!emp) return null;
                  const safeName = emp.name || "Unknown";
                  const safeInitial = safeName.charAt(0).toUpperCase();
                  
                  return (
                  <tr key={emp.id || Math.random()} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-100 to-indigo-50 flex items-center justify-center text-indigo-600 font-bold border border-indigo-200">
                          {safeInitial}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800">{safeName}</p>
                          <p className="text-xs text-slate-500">{emp.email || "No email"}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="text-sm font-medium text-slate-700">{emp.role || "N/A"}</p>
                      <p className="text-xs text-slate-500">{emp.department || "N/A"}</p>
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(emp.status)}`}>
                        {emp.status || "Active"}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => setViewEmployee(emp)}
                          className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors tooltip"
                          title="View"
                        >
                          <FiEye size={18} />
                        </button>
                        <Link 
                          to={`/edit-employee/${emp.id}`}
                          className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors tooltip"
                          title="Edit"
                        >
                          <FiEdit2 size={18} />
                        </Link>
                        <button 
                          onClick={() => handleDelete(emp.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors tooltip"
                          title="Delete"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )})
              )}
            </tbody>
          </table>
        </div>

      
        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-100 bg-white flex items-center justify-between text-sm text-slate-600">
            <div>
              Showing <span className="font-semibold text-slate-800">{startIndex + 1}</span> to <span className="font-semibold text-slate-800">{Math.min(startIndex + itemsPerPage, filteredEmployees.length)}</span> of <span className="font-semibold text-slate-800">{filteredEmployees.length}</span> results
            </div>
            
            <div className="flex items-center gap-1">
              <button 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <FiChevronLeft size={18} />
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`w-8 h-8 rounded-lg font-medium transition-colors ${
                    currentPage === page 
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' 
                      : 'hover:bg-slate-100 text-slate-600'
                  }`}
                >
                  {page}
                </button>
              ))}

              <button 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <FiChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>

      
      {viewEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform scale-100 transition-transform">
            
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-center relative">
              <button 
                onClick={() => setViewEmployee(null)}
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-black/10 hover:bg-black/20 p-1.5 rounded-lg transition-colors"
              >
                <FiX size={20} />
              </button>
              <div className="w-20 h-20 mx-auto bg-white rounded-full flex items-center justify-center text-3xl font-bold text-indigo-600 shadow-inner mb-3">
                {viewEmployee.name.charAt(0)}
              </div>
              <h2 className="text-2xl font-bold text-white">{viewEmployee.name}</h2>
              <p className="text-indigo-100">{viewEmployee.role || "Employee"}</p>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Email Address</p>
                <p className="text-slate-800 font-medium">{viewEmployee.email}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Department</p>
                  <p className="text-slate-800 font-medium">{viewEmployee.department}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Status</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(viewEmployee.status)}`}>
                    {viewEmployee.status || "Active"}
                  </span>
                </div>
              </div>
              
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Employee ID</p>
                <p className="text-slate-800 font-mono text-sm">{viewEmployee.id}</p>
              </div>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-100 flex gap-3">
              <button 
                onClick={() => setViewEmployee(null)}
                className="flex-1 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition-colors"
              >
                Close
              </button>
              <Link 
                to={`/edit-employee/${viewEmployee.id}`}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 text-center shadow-lg shadow-indigo-600/20 transition-colors"
              >
                Edit Details
              </Link>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}