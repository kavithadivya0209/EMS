import { useSelector } from "react-redux";

export default function Attendance() {
  const employees = useSelector((state) => state.employees.list);

 
  const getDailyStatus = (id) => {
    if (id % 5 === 0) return "Absent";
    if (id % 7 === 0) return "On Leave";
    return "Present";
  };

  const today = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });

  return (
    <div className="p-4 md:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Attendance Log</h1>
        <p className="text-slate-600 font-medium">Date: {today}</p>
      </div>

      <div className="bg-white rounded-lg shadow border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-100 border-b border-slate-200">
              <tr>
                <th className="p-4 font-semibold text-slate-700">Employee ID</th>
                <th className="p-4 font-semibold text-slate-700">Name</th>
                <th className="p-4 font-semibold text-slate-700">Department</th>
                <th className="p-4 font-semibold text-slate-700">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {employees.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-6 text-center text-slate-500">
                    No employees found.
                  </td>
                </tr>
              ) : (
                employees.map((emp, index) => {
                  if (!emp) return null;
                  const safeName = emp.name || "Unknown";
                  const status = getDailyStatus(emp.id || index);
                  
                  return (
                    <tr key={emp.id || Math.random()} className="hover:bg-slate-50">
                      <td className="p-4 text-slate-600">EMP-{emp.id || index + 1}</td>
                      <td className="p-4 font-medium text-slate-800">{safeName}</td>
                      <td className="p-4 text-slate-600">{emp.department || "N/A"}</td>
                      <td className="p-4">
                        <span className={`font-semibold ${
                          status === 'Present' ? 'text-green-600' :
                          status === 'Absent' ? 'text-red-600' :
                          'text-yellow-600'
                        }`}>
                          {status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
