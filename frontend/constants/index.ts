import { Users, BookOpen, Award } from "lucide-react";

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

export const SECTION_CONTENT = {
  HERO: {
    TITLE_START: "Learn from the",
    TITLE_HIGHLIGHT: "Best",
    TITLE_END: "Instructors",
    DESCRIPTION:
      "Transform your career with world-class courses from industry experts. Join millions of learners worldwide and unlock your potential.",
    CTA_EXPLORE: "Explore Courses",
    CTA_GET_STARTED: "Get Started",
    LEARNER_COUNT: "Join 50,000+ learners",
    RATING: "4.9/5 rating",
  },
  TESTIMONIALS: {
    TITLE: "What Our Students Say",
    SUBTITLE:
      "Join thousands of successful learners who have transformed their careers with our courses. Here are some of their stories.",
  },
};

export const HERO_STATS = [
  {
    icon: Users,
    value: "10K+",
    label: "Active Learners",
  },
  {
    icon: BookOpen,
    value: "500+",
    label: "Expert Courses",
  },
  {
    icon: Award,
    value: "95%",
    label: "Success Rate",
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Rahul Sharma",
    avatar: "RS",
    role: "Frontend Developer",
    company: "Tech Company",
    content:
      "LearnHub transformed my career! I went from knowing nothing about coding to landing a job as a frontend developer in just 6 months. The courses are practical and the instructors are amazing.",
    course: "Complete Web Development Bootcamp",
    rating: 5,
  },
  {
    id: 2,
    name: "Priya Verma",
    avatar: "PV",
    role: "Data Scientist",
    company: "Analytics Company",
    content:
      "The Python for Data Science course was exactly what I needed. I learned real-world applications and now I'm working on exciting machine learning projects. Highly recommended!",
    course: "Python for Data Science and Machine Learning",
    rating: 5,
  },
  {
    id: 3,
    name: "Aman Gupta",
    avatar: "AG",
    role: "UI/UX Designer",
    company: "Design Studio",
    content:
      "As a complete beginner in design, I was worried about learning the ropes. But the design courses on LearnHub made everything so accessible and fun to learn.",
    course: "UI/UX Design Masterclass",
    rating: 5,
  },
];
