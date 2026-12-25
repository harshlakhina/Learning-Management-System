"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { authApi } from "@/features/auth/authApi";
import { useAuthStore } from "@/features/auth/authStore";
import { useMutation } from "@tanstack/react-query";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import toast from "react-hot-toast";

function SignUpContent() {
  const [showPassword, setShowPassword] = useState(false);
  const searchParams = useSearchParams();
  const roleFromUrl = searchParams.get("role");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: roleFromUrl === "instructor" ? "instructor" : "student",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const router = useRouter();
  const { setUser, setToken, isAuthenticated, user, authChecked } =
    useAuthStore();
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    if (roleFromUrl === "instructor") {
      setFormData((prev) => ({ ...prev, role: "instructor" }));
    }
  }, [roleFromUrl]);

  const signUpMutation = useMutation({
    mutationFn: authApi.signup,

    onSuccess: (data) => {
      if (data.success) {
        toast.success("Account created successfully!. Welcome to Learnhb");

        setUser(data.data.user);
        setToken(data.data.token);

        localStorage.setItem("token", data.data.token);

        setIsRedirecting(true);

        setTimeout(() => {
          if (data.data.user.role === "instructor") {
            router.push("/instructor/onboarding");
          } else if (data.data.user.role === "student") {
            router.push("/student/dashboard");
          }
        }, 100);
      }
    },

    onError: (error: any) => {
      const errorMessage =
        error.response.data?.message || "SignUp failed. Please try again";

      toast.error(errorMessage);
      setErrors({ general: errorMessage });
    },
  });

  useEffect(() => {
    if (!authChecked || signUpMutation.isPending || isRedirecting) {
      return;
    }

    if (isAuthenticated && user) {
      if (user.role === "instructor") {
        router.push("/instructor/dashboard");
      } else if (user.role === "student") {
        router.push("/student/dashboard");
      } else if (user.role === "super_admin") {
        router.push("/admin/dashboard");
      }
    }
  }, [
    authChecked,
    isAuthenticated,
    user,
    router,
    signUpMutation.isPending,
    isRedirecting,
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const newErrors: { [key: string]: string } = {};
    if (!formData.name) {
      newErrors.name = "Name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 character";
    }

    if (formData.password != formData.confirmPassword) {
      newErrors.confirmPassword = "Password do not match";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    toast.loading("Creating your account...", { id: "signUp" });

    const { confirmPassword, ...signUpData } = formData;
    signUpMutation.mutate(signUpData);
  };

  const handleGoogleLogin = () => {
    toast.loading("Redirecting to Google...", {
      id: "google-login",
    });

    authApi.googleLogin(formData.role);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-gray-900">
            Create Account
          </CardTitle>

          <CardDescription className="text-gray-600">
            Join Learnhub and start your Learning journey
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {errors.general && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{errors.general}</p>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />

                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className={`pl-10 ${errors.name ? "border-red-500" : ""} py-4`}
                />
              </div>
              {errors.name && (
                <p className="text-sm text-red-600">{errors.name}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className={`pl-10 ${errors.email ? "border-red-500" : ""} py-4`}
                />
              </div>
              {errors.email && (
                <p className="text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />

                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      password: e.target.value,
                    })
                  }
                  className={`pl-10 pr-10 ${
                    errors.password ? "border-red-500" : ""
                  } py-4`}
                />

                <button
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>

              {errors.password && (
                <p className="text-sm text-red-600">{errors.password}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />

                <Input
                  id="confirm-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your Confirm password"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                  className={`pl-10 pr-10 ${
                    errors.confirmPassword ? "border-red-500" : ""
                  } py-4`}
                />

                <button
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>

              {errors.confirmPassword && (
                <p className="text-sm text-red-600">{errors.confirmPassword}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>I want to join as</Label>

              <RadioGroup
                value={formData.role}
                onValueChange={(value) =>
                  setFormData({
                    ...formData,
                    role: value as "student" | "instructor",
                  })
                }
                className="flex space-x-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="student" id="student" />
                  <Label htmlFor="student">Student</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="instructor" id="instructor" />
                  <Label htmlFor="instructor">Instructor</Label>
                </div>
              </RadioGroup>
            </div>

            <Button
              type="submit"
              className="w-full py-5"
              disabled={signUpMutation.isPending}
            >
              {signUpMutation.isPending ? "SignUp in..." : "SignUp in"}
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-300" />
              </div>

              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-500">
                  Or Continue with
                </span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={handleGoogleLogin}
            >
              {/* <GoogleLogoSvg className="w-5 h-5 mr-2" /> */}
              Continue with Google
            </Button>

            <div className="text-center text-sm">
              <span className="text-gray-600">Don't have an account?</span>
              <Link
                href="/login"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Sign In
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

const page = () => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <p className="text-gray-600">Loading...</p>
        </div>
      }
    >
      <SignUpContent />
    </Suspense>
  );
};

export default page;
