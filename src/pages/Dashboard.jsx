import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiUsers, FiUserCheck, FiBriefcase, FiCalendar, FiArrowUpRight, FiArrowDownRight } from "react-icons/fi";


const data = [
  { name: 'Jan', employees: 45 },
  { name: 'Feb', employees: 52 },
  { name: 'Mar', employees: 48 },
  { name: 'Apr', employees: 61 },
  { name: 'May', employees: 59 },
  { name: 'Jun', employees: 75 },
];

export default function Dashboard() {
  const employees = useSelector(state => state.employees.list);
  const { user } = useSelector(state => state.auth);

  const totalEmployees = employees.length || 75;
  const activeEmployees = Math.floor(totalEmployees * 0.9);
  const departments = 6;
  const pendingLeaves = 12;

  const stats = [
    {
      title: "Total Employees",
      value: totalEmployees,
      icon: FiUsers,
      trend: "+12.5%",
      isPositive: true,
      color: "from-blue-500 to-cyan-400",
      bgLight: "bg-blue-50",
      iconColor: "text-blue-500"
    },
    {
      title: "Active Employees",
      value: activeEmployees,
      icon: FiUserCheck,
      trend: "+5.2%",
      isPositive: true,
      color: "from-emerald-500 to-teal-400",
      bgLight: "bg-emerald-50",
      iconColor: "text-emerald-500"
    },
    {
      title: "Departments",
      value: departments,
      icon: FiBriefcase,
      trend: "0%",
      isPositive: true,
      color: "from-purple-500 to-indigo-400",
      bgLight: "bg-purple-50",
      iconColor: "text-purple-500"
    },
    {
      title: "Pending Leaves",
      value: pendingLeaves,
      icon: FiCalendar,
      trend: "-2.4%",
      isPositive: false,
      color: "from-orange-500 to-amber-400",
      bgLight: "bg-orange-50",
      iconColor: "text-orange-500"
    }
  ];

  return (
    <div className="animate-fade-in pb-10">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Dashboard</h1>
          <p className="text-slate-500 mt-1">Welcome back, {user?.name || 'Admin'}. Here's what's happening today.</p>
        </div>
        <Link
          to="/add-employee"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-indigo-600/20 transition-all transform hover:-translate-y-0.5"
        >
          + Add Employee
        </Link>
      </div>

     
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden group">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${stat.bgLight}`}>
                  <Icon className={`w-6 h-6 ${stat.iconColor}`} />
                </div>
                <div className={`flex items-center gap-1 text-sm font-semibold ${stat.isPositive ? 'text-emerald-500' : 'text-orange-500'}`}>
                  {stat.isPositive ? <FiArrowUpRight /> : <FiArrowDownRight />}
                  {stat.trend}
                </div>
              </div>
              <div>
                <h3 className="text-slate-500 text-sm font-medium">{stat.title}</h3>
                <p className="text-3xl font-bold text-slate-800 mt-1">{stat.value}</p>
              </div>
              
            
              <div className={`absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r ${stat.color} transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
     
       

       

      </div>
    </div>
  );
}