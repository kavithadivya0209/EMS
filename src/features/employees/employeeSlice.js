import { createSlice } from "@reduxjs/toolkit";

const initialMockEmployees = [
  { 
    id: 1, name: "Alice Johnson", email: "alice.j@example.com", department: "Engineering", role: "Frontend Developer", status: "Active",
    personal: { dob: "1995-05-15", phone: "+91 9876543210", gender: "Female", address: "123 Tech Park, Chennai" },
    work: { joiningDate: "2021-02-10", experience: "4 Years", workType: "Office" }
  },
  { 
    id: 2, name: "Bob Smith", email: "bob.s@example.com", department: "Design", role: "UI/UX Designer", status: "Active",
    personal: { dob: "1992-08-22", phone: "+91 8765432109", gender: "Male", address: "45 Creative St, Bangalore" },
    work: { joiningDate: "2020-11-15", experience: "6 Years", workType: "Remote" }
  },
  { 
    id: 3, name: "Charlie Davis", email: "charlie.d@example.com", department: "Product", role: "Product Manager", status: "On Leave",
    personal: { dob: "1988-03-10", phone: "+91 7654321098", gender: "Male", address: "78 Management Ave, Mumbai" },
    work: { joiningDate: "2019-05-20", experience: "10 Years", workType: "Hybrid" }
  },
  { 
    id: 4, name: "Diana Evans", email: "diana.e@example.com", department: "Marketing", role: "Marketing Specialist", status: "Active",
    personal: { dob: "1996-12-05", phone: "+91 6543210987", gender: "Female", address: "12 Growth Rd, Hyderabad" },
    work: { joiningDate: "2022-01-05", experience: "2 Years", workType: "Office" }
  },
  { 
    id: 5, name: "Evan Wright", email: "evan.w@example.com", department: "Engineering", role: "Backend Developer", status: "Active",
    personal: { dob: "1994-07-30", phone: "+91 5432109876", gender: "Male", address: "90 Code Ln, Pune" },
    work: { joiningDate: "2021-08-12", experience: "3 Years", workType: "Remote" }
  }
];


for (let i = 6; i <= 15; i++) {
  const roles = ["HR Manager", "Sales Executive", "DevOps Engineer", "Financial Analyst", "Graphic Designer", "Fullstack Developer", "Content Writer", "Account Manager", "Scrum Master", "QA Engineer"];
  const depts = ["HR", "Sales", "Engineering", "Finance", "Design", "Engineering", "Marketing", "Sales", "Product", "Engineering"];
  initialMockEmployees.push({
    id: i,
    name: `Employee ${i}`,
    email: `emp${i}@example.com`,
    department: depts[i-6],
    role: roles[i-6],
    status: "Active",
    personal: { dob: "1990-01-01", phone: `+91 90000000${i}`, gender: i % 2 === 0 ? "Male" : "Female", address: "City Center, India" },
    work: { joiningDate: "2023-01-01", experience: "1 Year", workType: "Office" }
  });
}

const saved = JSON.parse(localStorage.getItem("employees"));
const initialStateList = saved && saved.length > 0 ? saved : initialMockEmployees;


if (!saved || saved.length === 0) {
  localStorage.setItem("employees", JSON.stringify(initialMockEmployees));
}

const employeeSlice = createSlice({
  name: "employees",
  initialState: {
    list: initialStateList,
  },
  reducers: {
    addEmployee: (state, action) => {
      state.list.unshift(action.payload); 
      localStorage.setItem("employees", JSON.stringify(state.list));
    },
    updateEmployee: (state, action) => {
      const index = state.list.findIndex(emp => emp.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
        localStorage.setItem("employees", JSON.stringify(state.list));
      }
    },
    deleteEmployee: (state, action) => {
      state.list = state.list.filter(emp => emp.id !== action.payload);
      localStorage.setItem("employees", JSON.stringify(state.list));
    },
  },
});

export const { addEmployee, updateEmployee, deleteEmployee } = employeeSlice.actions;
export default employeeSlice.reducer;