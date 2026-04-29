import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateEmployee } from "../features/employees/employeeSlice";
import { useNavigate, useParams, Link } from "react-router-dom";
import { 
  FiUser, FiMail, FiBriefcase, FiTag, FiCheckCircle, 
  FiArrowLeft, FiSave, FiPhone, FiCalendar, FiMapPin, FiActivity 
} from "react-icons/fi";

export default function EditEmployee() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const employees = useSelector((state) => state.employees.list);

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    role: "",
    status: "Active",
    dob: "",
    phone: "",
    gender: "Male",
    address: "",
    joiningDate: "",
    experience: "",
    workType: "Office"
  });

  useEffect(() => {
    const employee = employees.find(emp => emp.id.toString() === id);
    if (employee) {
      
      setForm({
        ...employee,
        dob: employee.personal?.dob || "",
        phone: employee.personal?.phone || "",
        gender: employee.personal?.gender || "Male",
        address: employee.personal?.address || "",
        joiningDate: employee.work?.joiningDate || "",
        experience: employee.work?.experience || "",
        workType: employee.work?.workType || "Office"
      });
    } else {
      navigate("/employees");
    }
  }, [id, employees, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = e => {
    e.preventDefault();

    const updatedEmployee = {
      id: form.id,
      name: form.name,
      email: form.email,
      department: form.department,
      role: form.role,
      status: form.status,
      personal: {
        dob: form.dob,
        phone: form.phone,
        gender: form.gender,
        address: form.address
      },
      work: {
        joiningDate: form.joiningDate,
        experience: form.experience,
        workType: form.workType
      }
    };

    dispatch(updateEmployee(updatedEmployee));
    navigate("/employees");
  };

  return (
    <div className="animate-fade-in pb-10">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/employees" className="p-2 bg-white rounded-lg shadow-sm border border-slate-200 text-slate-500 hover:text-indigo-600 hover:border-indigo-200 transition-colors">
          <FiArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Edit Employee</h1>
          <p className="text-slate-500 mt-1">Update information for {form.name}.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 max-w-4xl overflow-hidden">
        <form onSubmit={submit}>
       
          <div className="bg-slate-50/50 border-b border-slate-100 px-8 py-5">
            <h2 className="text-lg font-bold text-slate-700">Employment Details</h2>
          </div>
          
          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 block">Full Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiUser className="text-slate-400 group-focus-within:text-indigo-500" />
                </div>
                <input
                  name="name" value={form.name} required placeholder="Enter the Full Name"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 block">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiMail className="text-slate-400 group-focus-within:text-indigo-500" />
                </div>
                <input
                  name="email" type="email" value={form.email} required placeholder="Enter Correct Email"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 block">Department</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiBriefcase className="text-slate-400 group-focus-within:text-indigo-500" />
                </div>
                <select
                  name="department" value={form.department} required
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all appearance-none"
                  onChange={handleChange}
                >
                  <option value="">Select Department</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Design">Design</option>
                  <option value="Marketing">Marketing</option>
                  <option value="HR">HR</option>
                  <option value="Development">Development</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 block">Role / Position</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiTag className="text-slate-400 group-focus-within:text-indigo-500" />
                </div>
                <input
                  name="role" value={form.role} required placeholder="Enter the Role"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 block">Joining Date</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiCalendar className="text-slate-400 group-focus-within:text-indigo-500" />
                </div>
                <input
                  name="joiningDate" type="date" value={form.joiningDate} required
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 block">Experience</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiActivity className="text-slate-400 group-focus-within:text-indigo-500" />
                </div>
                <input
                  name="experience" value={form.experience} required placeholder="e.g. 5 Years"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 block">Work Type</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiBriefcase className="text-slate-400 group-focus-within:text-indigo-500" />
                </div>
                <select
                  name="workType" value={form.workType} required
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all appearance-none"
                  onChange={handleChange}
                >
                  <option value="Office">Office</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 block">Status</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiCheckCircle className="text-slate-400 group-focus-within:text-indigo-500" />
                </div>
                <select
                  name="status" value={form.status} required
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all appearance-none"
                  onChange={handleChange}
                >
                  <option value="Active">Active</option>
                  <option value="On Leave">On Leave</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>

     
          <div className="bg-slate-50/50 border-t border-b border-slate-100 px-8 py-5 mt-4">
            <h2 className="text-lg font-bold text-slate-700">Personal Details</h2>
          </div>

          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 block">Date of Birth</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiCalendar className="text-slate-400 group-focus-within:text-indigo-500" />
                </div>
                <input
                  name="dob" type="date" value={form.dob} required
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 block">Phone Number</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiPhone className="text-slate-400 group-focus-within:text-indigo-500" />
                </div>
                <input
                  name="phone" value={form.phone} required placeholder="+91 00000 00000"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 block">Gender</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiUser className="text-slate-400 group-focus-within:text-indigo-500" />
                </div>
                <select
                  name="gender" value={form.gender} required
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all appearance-none"
                  onChange={handleChange}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-semibold text-slate-700 block">Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 pt-3 flex items-start pointer-events-none">
                  <FiMapPin className="text-slate-400 group-focus-within:text-indigo-500" />
                </div>
                <textarea
                  name="address" value={form.address} required placeholder="Full residential address..." rows="3"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  onChange={handleChange}
                ></textarea>
              </div>
            </div>
          </div>

          <div className="p-8 bg-slate-50/50 border-t border-slate-100 flex justify-end gap-3">
            <Link to="/employees" className="px-6 py-2.5 rounded-xl font-medium text-slate-600 hover:bg-slate-100 transition-colors">
              Cancel
            </Link>
            <button type="submit" className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-medium shadow-lg shadow-indigo-600/20 transition-all transform hover:-translate-y-0.5 active:scale-95">
              <FiSave />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

