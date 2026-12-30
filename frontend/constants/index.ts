import { Users, BookOpen, Award, Mail, Phone, MapPin } from "lucide-react";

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
    CTA_TITLE: "Ready to Start Your Learning Journey?",
    CTA_SUBTITLE:
      "Join millions of learners worldwide and unlock your potential with our world-class courses and expert instructors.",
    CTA_PRIMARY: "Get Started Today",
    CTA_SECONDARY: "Browse Courses",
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

export const LEARNING_STATS = [
  { value: "50K+", label: "Active Students", color: "text-blue-600" },
  { value: "500+", label: "Expert Instructors", color: "text-purple-600" },
  { value: "10K+", label: "Courses Available", color: "text-green-600" },
  { value: "4.8/5", label: "Average Rating", color: "text-orange-600" },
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
  {
    id: 4,
    name: "Neha Singh",
    avatar: "NS",
    role: "Full Stack Developer",
    company: "Software Solutions",
    content:
      "LearnHub helped me build a strong foundation in web development. The hands-on projects and structured learning approach gave me the confidence to build real-world applications.",
    course: "Full Stack Web Development",
    rating: 5,
  },
  {
    id: 5,
    name: "Arjun Mehta",
    avatar: "AM",
    role: "Backend Developer",
    company: "IT Solutions",
    content:
      "I always struggled to understand backend development, but LearnHub made it simple. The practical lessons helped me improve my skills and confidently work on backend projects.",
    course: "Backend Development with Node.js",
    rating: 5,
  },
];


export const FOOTER_LINKS = {
  platform: [
    { label: "About Us", href: "/about" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Careers", href: "/careers" },
  ],
  resources: [
    { label: "Contact", href: "/contact" },
    { label: "Blog", href: "/blog" },
    { label: "Support", href: "/support" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

export const FOOTER_CONTACT = [
  {
    icon: Mail,
    label: "hello@learnhub.com",
    href: "mailto:hello@learnhub.com",
  },
  {
    icon: Phone,
    label: "+1 (555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: MapPin,
    label: "San Francisco, CA",
    href: undefined,
  },
];

export const SOCIAL_LINKS = [
  { icon: "", label: "Facebook", href: "#" },
  { icon: "", label: "Twitter", href: "#" },
  { icon: "", label: "Instagram", href: "#" },
];