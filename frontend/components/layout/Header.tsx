import { NAV_LINKS, ROLE_DASHBOARD_MAPPING, USER_ROLES } from "@/constants";
import { useAuthStore } from "@/features/auth/authStore";
import {
  BookOpen,
  GraduationCap,
  Info,
  Mail,
  Menu,
  Shield,
  User,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "../ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isAuthenticated, authChecked } = useAuthStore();

  const pathName = usePathname();

  const getDashboardLink = () => {
    if (!user) return "/login";
    return ROLE_DASHBOARD_MAPPING[user.role] || "/login";
  };

  const getRoleLabel = () => {
    if (!user) return "";

    const role = USER_ROLES.find((r) => r.value === user.role);

    return role ? role.label : "";
  };

  const isActive = (href: string) =>
    pathName === href || (href !== "/" && pathName?.startsWith(href));

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2.5 group">
            <div className="w-9 h-9 bg-linear-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-md group">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-linear-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              LearnHub
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);

              const Icon =
                link.href === "/courses"
                  ? BookOpen
                  : link.href === "/about"
                    ? Info
                    : link.href === "/contact"
                      ? Mail
                      : null;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-indigo-50 text-indigo-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {authChecked && !isAuthenticated && (
              <Link href="/signup?role=instructor">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-purple-600 hover:text-purple-700 hover:bg-purple-50"
                >
                  Become an Instructor
                </Button>
              </Link>
            )}

            {authChecked && isAuthenticated ? (
              <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center bg-linear-to-br from-gray-100 to-gray-200">
                    {user?.role === "super_admin" ? (
                      <Shield className="w-4 h-4 text-red-600" />
                    ) : user?.role === "instructor" ? (
                      <BookOpen className="w-4 h-4 text-purple-600" />
                    ) : (
                      <User className="w-4 h-4 text-blue-600" />
                    )}
                  </div>

                  <div className="text-left">
                    <p className="text-sm font-semibold text-gray-900 leading-tight">
                      {user?.name}
                    </p>
                    <p className="text-xs text-gray-500">{getRoleLabel()}</p>
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="rounded-lg"
                >
                  <Link href={getDashboardLink()}>Dashboard</Link>
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  asChild
                  className="rounded-lg px-4 py-2"
                >
                  <Link href="/login">Sign in</Link>
                </Button>

                <Button
                  size="sm"
                  asChild
                  className="rounded-lg bg-blue-600 hover:bg-blue-700 px-4 py-2"
                >
                  <Link href="/signup">Sign Up</Link>
                </Button>
              </div>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden rounded-lg"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white">
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);

                const Icon =
                  link.href === "/courses"
                    ? BookOpen
                    : link.href === "/about"
                      ? Info
                      : link.href === "/contact"
                        ? Mail
                        : null;

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all`}
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {authChecked && !isAuthenticated && (
              <Link
                href="/signup?role=instructor"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-base text-purple-600 hover:bg-purple-50"
              >
                <GraduationCap className="w-5 h-5" />
                Become an Instructor
              </Link>
            )}
            {authChecked && isAuthenticated ? (
              <div className="space-y-2">
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-50">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-linear-to-br from-gray-100 to-gray-200">
                    {user?.role === "super_admin" ? (
                      <Shield className="w-4 h-4 text-red-600" />
                    ) : user?.role === "instructor" ? (
                      <BookOpen className="w-4 h-4 text-purple-600" />
                    ) : (
                      <User className="w-4 h-4 text-blue-600" />
                    )}
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-900 leading-tight">
                      {user?.name}
                    </p>
                    <p className="text-xs text-gray-500">{getRoleLabel()}</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="rounded-lg"
                >
                  <Link
                    onClick={() => setIsMenuOpen(false)}
                    href={getDashboardLink()}
                  >
                    Dashboard
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-2">
                <Button
                  variant="ghost"
                  asChild
                  className="rounded-xl w-full px-4 py-2"
                >
                  <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                    Sign in
                  </Link>
                </Button>

                <Button
                  asChild
                  className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-2"
                >
                  <Link href="/signup" onClick={() => setIsMenuOpen(false)}>
                    Sign Up
                  </Link>
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
