import { FiMonitor, FiUsers, FiPieChart, FiTrendingUp } from "react-icons/fi";

export default function Departments() {
  const departments = [
    {
      name: "IT Department",
      description: "Manages technical infrastructure, software development, and support.",
      icon: FiMonitor,
      color: "text-blue-600",
      bg: "bg-blue-50",
      employees: 8,
    },
    {
      name: "HR Department",
      description: "Handles recruitment, employee relations, and company culture.",
      icon: FiUsers,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      employees: 3,
    },
    {
      name: "Finance Department",
      description: "Oversees budgeting, payroll, forecasting, and financial health.",
      icon: FiPieChart,
      color: "text-purple-600",
      bg: "bg-purple-50",
      employees: 2,
    },
    {
      name: "Sales Department",
      description: "Drives revenue growth, manages client relationships, and expands markets.",
      icon: FiTrendingUp,
      color: "text-orange-600",
      bg: "bg-orange-50",
      employees: 5,
    },
  ];

  return (
    <div className="animate-fade-in pb-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Departments</h1>
        <p className="text-slate-500 mt-1">Overview of company divisions and teams.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {departments.map((dept, index) => {
          const Icon = dept.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-100 hover:shadow-md transition-all group">
              <div className="flex items-start gap-4">
                <div className={`p-4 rounded-xl ${dept.bg} ${dept.color} group-hover:scale-110 transition-transform`}>
                  <Icon size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{dept.name}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">
                    {dept.description}
                  </p>
                  <div className="inline-block px-3 py-1 bg-slate-50 border border-slate-200 rounded-full text-xs font-semibold text-slate-600">
                    {dept.employees} Employees
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
