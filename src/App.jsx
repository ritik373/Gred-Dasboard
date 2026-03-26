import { BookOpen, LayoutDashboard, Menu, Moon, Sun, Users } from "lucide-react";
import { useState } from "react";
import { Bar, BarChart, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
// import './App.css';

const stats = [
  { title: "Users", value: 1240 },
  { title: "Courses", value: 86 },
  { title: "Enrollments", value: 3421 },
  { title: "Completion Rate", value: "76%" }
];

const chartData = [
  { name: "Jan", users: 200, enrollments: 400 },
  { name: "Feb", users: 300, enrollments: 600 },
  { name: "Mar", users: 500, enrollments: 900 },
  { name: "Apr", users: 400, enrollments: 700 },
  { name: "May", users: 700, enrollments: 1200 }
];

const usersData = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  email: `user${i + 1}@gmail.com`,
  role: i % 2 === 0 ? "Student" : "Instructor"
}));

export default function DashboardApp() {
  const [page, setPage] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [sidebar, setSidebar] = useState(true);
  const [dark, setDark] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  const filteredUsers = usersData.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className={`min-h-screen transition-colors duration-300 ${dark ? "bg-gray-900 text-white" : "bg-white text-black"}`}>
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <div className={`${sidebar ? "w-64" : "w-16"} ${dark ? "bg-gray-800" : "bg-gray-100"} shadow-lg transition-all`}>
          <div className="p-4 font-bold text-xl">GRED</div>

          <nav className="space-y-2 p-2">
            <button className="flex items-center gap-2 w-full p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700" onClick={() => setPage("dashboard")}>
              <LayoutDashboard size={18}/> Dashboard
            </button>

            <button className="flex items-center gap-2 w-full p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700" onClick={() => setPage("users")}>
              <Users size={18}/> Users
            </button>

            <button className="flex items-center gap-2 w-full p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700" onClick={() => setPage("courses")}>
              <BookOpen size={18}/> Courses
            </button>
          </nav>
        </div>

        {/* Main */}
        <div className="flex-1 p-6">
          <div className="flex justify-between items-center mb-6">
            <button className="p-2 border rounded" onClick={() => setSidebar(!sidebar)}>
              <Menu />
            </button>

            <button className="p-2 border rounded" onClick={() => setDark(!dark)}>
              {dark ? <Sun /> : <Moon />}
            </button>
          </div>

          {page === "dashboard" && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                  <div key={i} className={`p-4 rounded-2xl shadow ${dark ? "bg-gray-800" : "bg-white"}`}>
                    <div className="text-sm opacity-70">{stat.title}</div>
                    <div className="text-2xl font-bold">{stat.value}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                <div className={`p-4 rounded-2xl shadow ${dark ? "bg-gray-800" : "bg-white"}`}>
                  <h2 className="font-semibold mb-2">User Growth</h2>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={chartData}>
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="users" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className={`p-4 rounded-2xl shadow ${dark ? "bg-gray-800" : "bg-white"}`}>
                  <h2 className="font-semibold mb-2">Enrollments</h2>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={chartData}>
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="enrollments" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}

          {page === "users" && (
            <div className={`p-4 rounded-2xl shadow ${dark ? "bg-gray-800" : "bg-white"}`}>
              <div className="flex justify-between mb-4">
                <h2 className="text-lg font-semibold">Users</h2>
                <input
                  placeholder="Search users..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="border px-3 py-2 rounded-lg text-black"
                />
              </div>

              <table className="w-full text-left">
                <thead>
                  <tr className="border-b">
                    <th className="p-2">Name</th>
                    <th className="p-2">Email</th>
                    <th className="p-2">Role</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedUsers.map((user) => (
                    <tr key={user.id} className="border-b">
                      <td className="p-2">{user.name}</td>
                      <td className="p-2">{user.email}</td>
                      <td className="p-2">{user.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="flex justify-end gap-2 mt-4">
                <button
                  className="px-3 py-1 border rounded"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                >
                  Prev
                </button>

                <span className="px-3 py-2">
                  {currentPage} / {totalPages}
                </span>

                <button
                  className="px-3 py-1 border rounded"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {page === "courses" && (
            <div className={`p-4 rounded-2xl shadow ${dark ? "bg-gray-800" : "bg-white"}`}>
              <h2 className="text-lg font-semibold">Courses</h2>
              <p className="opacity-70">Course list with pagination can be added here.</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
