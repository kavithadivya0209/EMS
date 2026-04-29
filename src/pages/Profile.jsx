import { useSelector } from "react-redux";
import { FiUser, FiMail, FiBriefcase, FiMapPin, FiPhone } from "react-icons/fi";

export default function Profile() {
  const { user } = useSelector(state => state.auth);
  const employees = useSelector(state => state.employees.list);

  const employeeData = employees.find(emp => emp.email === user?.email);

  const name = user?.name || "Admin User";
  const email = user?.email || "admin@example.com";
  const role = employeeData?.role || user?.role || "Administrator";
  const department = employeeData?.department || "Management";
  
  const personal = employeeData?.personal || { dob: "N/A", phone: "+91 0000000000", gender: "N/A", address: "N/A" };
  const work = employeeData?.work || { joiningDate: "N/A", experience: "N/A", workType: "N/A" };

  const initial = name.charAt(0).toUpperCase();

  return (
    <div className="p-4 md:p-8 flex justify-center animate-fade-in">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-8">
    
        <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
        
   
        <div className="px-8 pb-8 relative">
       
          <div className="absolute -top-16 bg-white p-2 rounded-full shadow-md">
            <div className="w-28 h-28 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-5xl font-bold border-4 border-white">
              {initial}
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium text-sm transition-colors border border-slate-200">
              Edit Profile
            </button>
          </div>

          <div className="mt-4 border-b border-slate-100 pb-6">
            <h1 className="text-3xl font-bold text-slate-800">{name}</h1>
            <p className="text-slate-500 font-medium mt-1 flex items-center gap-2">
              <FiBriefcase className="text-indigo-400" />
              {role}
            </p>
          </div>

          <div className="mt-8 space-y-8">
          
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <FiUser className="text-indigo-500" />
                Personal Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Email</p>
                  <p className="text-slate-800 font-medium">{email}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Phone</p>
                  <p className="text-slate-800 font-medium">{personal.phone}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Date of Birth</p>
                  <p className="text-slate-800 font-medium">{personal.dob}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Gender</p>
                  <p className="text-slate-800 font-medium">{personal.gender}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 sm:col-span-2">
                  <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Address</p>
                  <p className="text-slate-800 font-medium">{personal.address}</p>
                </div>
              </div>
            </div>

          
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <FiBriefcase className="text-indigo-500" />
                Work Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Department</p>
                  <p className="text-slate-800 font-medium">{department}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Experience</p>
                  <p className="text-slate-800 font-medium">{work.experience}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Joining Date</p>
                  <p className="text-slate-800 font-medium">{work.joiningDate}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Work Type</p>
                  <p className="text-slate-800 font-medium">{work.workType}</p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
