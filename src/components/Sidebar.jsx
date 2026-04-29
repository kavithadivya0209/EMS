import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";
import {
  FiGrid,
  FiUsers,
  FiBriefcase,
  FiCalendar,
  FiCheckSquare,
  FiUser,
  FiLogOut,
} from "react-icons/fi";

export default function Sidebar() {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const allNavLinks = [
    { name: "Dashboard", path: "/dashboard", icon: FiGrid },
    { name: "Employees", path: "/employees", icon: FiUsers },
    { name: "Departments", path: "/departments", icon: FiBriefcase },
    { name: "Attendance", path: "/attendance", icon: FiCalendar },
    { name: "Tasks", path: "/tasks", icon: FiCheckSquare },
    { name: "Profile", path: "/profile", icon: FiUser },
  ];

  const navLinks = allNavLinks.filter((link) => {
    if (user?.role === "HR") {
      return link.name !== "Tasks";
    }
    if (user?.role === "Employee") {
      return link.name !== "Departments";
    }
    return true;
  });

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <aside className="w-64 h-screen bg-[#0f172a] text-slate-300 flex flex-col border-r border-slate-800 shadow-xl fixed left-0 top-0">
      <div className="p-6">
        <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 tracking-wider">
          EMS<span className="text-slate-100">.</span>
        </h2>
        <p className="text-xs text-slate-500 mt-1 uppercase font-semibold tracking-widest">
          Workspace
        </p>
      </div>

      <div className="px-4 pb-4">
        <div className="bg-slate-800/50 p-4 rounded-xl flex items-center gap-3 border border-slate-700/50">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-lg">
            {user?.name?.charAt(0) || "U"}
          </div>
          <div>
            <p className="text-sm font-bold text-white">{user?.name || "User"}</p>
            <p className="text-xs text-slate-400">{user?.role || "Employee"}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 space-y-2 mt-4 custom-scrollbar">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;
          const Icon = link.icon;
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group font-medium ${
                isActive
                  ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                  : "hover:bg-slate-800 hover:text-slate-100 border border-transparent"
              }`}
            >
              <Icon
                size={18}
                className={`${
                  isActive ? "text-indigo-400" : "text-slate-500 group-hover:text-indigo-300"
                } transition-colors`}
              />
              {link.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl hover:bg-red-500/10 hover:text-red-400 border border-transparent hover:border-red-500/20 text-slate-400 transition-all duration-200 group font-medium"
        >
          <FiLogOut size={18} className="group-hover:text-red-400 transition-colors" />
          Logout
        </button>
      </div>
    </aside>
  );
}
