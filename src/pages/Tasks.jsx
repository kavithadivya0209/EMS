import { useState } from "react";
import { useSelector } from "react-redux";

export default function Tasks() {
  const employees = useSelector((state) => state.employees.list);

 
  const getEmployeeName = (taskId) => {
    if (!employees || employees.length === 0) return "Unassigned";
    const index = taskId % employees.length;
    const emp = employees[index];
    return emp ? (emp.name || "Unknown") : "Unassigned";
  };


  const [tasks] = useState([
    { id: 1, title: "Review Q3 Performance Appraisals", status: "In Progress", dueDate: "2023-10-15" },
    { id: 2, title: "Setup Developer Laptops", status: "Pending", dueDate: "2023-10-20" },
    { id: 3, title: "Update Employee Handbook", status: "Completed", dueDate: "2023-09-30" },
    { id: 4, title: "Prepare Monthly Budget Report", status: "Pending", dueDate: "2023-10-25" },
    { id: 5, title: "Client Onboarding Presentation", status: "In Progress", dueDate: "2023-10-18" },
    { id: 6, title: "Server Maintenance", status: "Completed", dueDate: "2023-10-01" },
  ]);

  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter(t => t.status === "Pending").length;
  const inProgressTasks = tasks.filter(t => t.status === "In Progress").length;
  const completedTasks = tasks.filter(t => t.status === "Completed").length;

  return (
    <div className="p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Task Management</h1>
        <p className="text-slate-600 mt-1">Track and manage tasks assigned to your employees.</p>
      </div>

     
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow border border-slate-200">
          <h3 className="text-slate-500 font-medium mb-1">Total Tasks</h3>
          <p className="text-3xl font-bold text-slate-800">{totalTasks}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border border-slate-200 border-l-4 border-l-yellow-400">
          <h3 className="text-slate-500 font-medium mb-1">Pending Tasks</h3>
          <p className="text-3xl font-bold text-yellow-600">{pendingTasks}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border border-slate-200 border-l-4 border-l-blue-400">
          <h3 className="text-slate-500 font-medium mb-1">In Progress</h3>
          <p className="text-3xl font-bold text-blue-600">{inProgressTasks}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border border-slate-200 border-l-4 border-l-green-400">
          <h3 className="text-slate-500 font-medium mb-1">Completed Tasks</h3>
          <p className="text-3xl font-bold text-green-600">{completedTasks}</p>
        </div>
      </div>

      
      <div className="bg-white rounded-lg shadow border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50">
          <h2 className="font-bold text-slate-700">Recent Tasks</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 font-semibold text-slate-700">Task Name</th>
                <th className="p-4 font-semibold text-slate-700">Assigned To</th>
                <th className="p-4 font-semibold text-slate-700">Due Date</th>
                <th className="p-4 font-semibold text-slate-700">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tasks.map((task) => (
                <tr key={task.id} className="hover:bg-slate-50">
                  <td className="p-4 font-medium text-slate-800">{task.title}</td>
                  <td className="p-4 text-slate-600">{getEmployeeName(task.id)}</td>
                  <td className="p-4 text-slate-600">{task.dueDate}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      task.status === 'Completed' ? 'bg-green-100 text-green-700' :
                      task.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {task.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
