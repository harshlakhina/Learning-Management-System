export const NAV_LINKS = [
  { name: "Courses", href: "/courses" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export const ROLE_DASHBOARD_MAPPING: Record<string, string> = {
  super_admin: "/admin/dashboard",
  instructor: "/instructor/dashboard",
  student: "/student/dashboard",
};

export const USER_ROLES = [
  { value: "all", label: "All Roles" },
  { value: "student", label: "Student" },
  { value: "instructor", label: "Instructor" },
  { value: "super_admin", label: "Super Admin" },
];
