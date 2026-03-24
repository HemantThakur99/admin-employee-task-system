export const users = [
  {
    id: 1,
    email: "admin123@gmail.com",
    password: "admin123",
    role: "admin",
    name: "Admin"
  },
  {
    id: 2,
    email: "emp1@gmail.com",
    password: "emp123",
    role: "employee",
    name: "Rahul",
    tasks: [
      { title: "UI Design", status: "Pending" },
      { title: "Fix Bugs", status: "Completed" }
    ]
  },
  {
    id: 3,
    email: "emp2@gmail.com",
    password: "emp123",
    role: "employee",
    name: "Amit",
    tasks: [
      { title: "API Testing", status: "Pending" }
    ]
  }
];