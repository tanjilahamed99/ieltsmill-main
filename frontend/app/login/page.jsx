"use client";

import React, { useState, useEffect } from "react";
import { Mail, Lock, User, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { login, register } from "../../action/auth";
import { useAppDispatch } from "../../features/Store";
import { setCredentials } from "../../features/slice/auth/authSlice";
import { useRedirectIfLoggedIn, homeFor, canEnterDashboard } from "../../hooks/useRedirectIfLoggedIn";
import { getErrorMessage } from "../../lib/errors";
import RejectedModal from "../../components/Shared/RejectedModal";


const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [rejected, setRejected] = useState(false);
  const [notice, setNotice] = useState("");
  const router = useRouter();
  const dispatch = useAppDispatch();
  // Signed-in visitors go straight to their dashboard.
  const checking = useRedirectIfLoggedIn();

  // "/login?mode=register" opens the sign-up form.
  useEffect(() => {
    const t = setTimeout(() => {
      if (new URLSearchParams(window.location.search).get("mode") === "register") {
        setIsLogin(false);
      }
    }, 0);
    return () => clearTimeout(t);
  }, []);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear the field error and the server error when the user starts typing
    if (errors[name] || errors.general) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
        general: undefined,
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    // Signup specific validations
    if (!isLogin) {
      if (!formData.name) {
        newErrors.name = "Full name is required";
      } else if (formData.name.length < 2) {
        newErrors.name = "Name must be at least 2 characters";
      }

      if (!formData.confirmPassword) {
        newErrors.confirmPassword = "Please confirm your password";
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      let res;

      if (!isLogin) {
        res = await register({
          email: formData.email,
          password: formData.password,
          name: formData.name,
        });
      } else {
        res = await login({
          email: formData.email,
          password: formData.password,
        });
      }

      if (!isLogin) {
        // Registering gives no token: the account waits for admin approval.
        // Send the person to the sign-in form with their email filled in.
        setFormData({
          email: formData.email,
          password: "",
          name: "",
          confirmPassword: "",
        });
        setIsLogin(true);
        setNotice(
          "Account created. Sign in to see its status; your coach will approve it soon.",
        );
        return;
      }

      // Store only token
      localStorage.setItem("token", res.data.token);
      // User in Redux
      dispatch(setCredentials(res.data.user));
      // Pending students see the home page (with a waiting notice);
      // approved students and admins go to their dashboard.
      router.push(canEnterDashboard(res.data.user) ? homeFor(res.data.user) : "/");
    } catch (error) {
      // A rejected account gets a notice instead of a form error.
      if (error.response?.data?.code === "ACCOUNT_REJECTED") {
        setRejected(true);
        return;
      }
      const message = getErrorMessage(
        error,
        isLogin
          ? "Could not sign you in. Please try again."
          : "Could not create your account. Please try again.",
      );
      setErrors({ general: message });
    } finally {
      setIsLoading(false);
    }
  };

  // Toggle between login and signup
  const toggleAuthMode = () => {
    setNotice("");
    setIsLogin(!isLogin);
    setErrors({});
    setFormData({
      email: "",
      password: "",
      name: "",
      confirmPassword: "",
    });
  };

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-red-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <>
      {rejected && <RejectedModal onClose={() => setRejected(false)} />}
    <div className="min-h-screen bg-surface flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full">
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
            IELTS-MILL
          </h1>
          <p className="text-muted mt-2">Master Your IELTS Journey</p>
        </div>

        {/* Auth Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-border overflow-hidden">
          {/* Toggle Buttons */}
          <div className="flex">
            <button
              type="button"
              onClick={() => setIsLogin(true)}
              disabled={isLoading}
              className={`flex-1 py-4 text-center font-semibold transition-all duration-300 ${
                isLogin
                  ? "bg-linear-to-r from-primary to-secondary text-white"
                  : "bg-white text-text hover:bg-gray-50"
              } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}>
              Login
            </button>
            <button
              type="button"
              onClick={() => setIsLogin(false)}
              disabled={isLoading}
              className={`flex-1 py-4 text-center font-semibold transition-all duration-300 ${
                !isLogin
                  ? "bg-linear-to-r from-primary to-secondary text-white"
                  : "bg-white text-text hover:bg-gray-50"
              } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}>
              Sign Up
            </button>
          </div>

          <div className="p-6 md:p-8">
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={isLoading}
                      className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent bg-white text-text ${
                        errors.name ? "border-red-500" : "border-border"
                      }`}
                      placeholder="Enter your full name"
                      required={!isLogin}
                    />
                  </div>
                  {errors.name && (
                    <p role="alert" className="text-red-600 text-sm mt-1">{errors.name}</p>
                  )}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isLoading}
                    className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent bg-white text-text ${
                      errors.email ? "border-red-500" : "border-border"
                    }`}
                    placeholder="Enter your email"
                    required
                  />
                </div>
                {errors.email && (
                  <p role="alert" className="text-red-600 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    disabled={isLoading}
                    className={`w-full pl-10 pr-12 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent bg-white text-text ${
                      errors.password ? "border-red-500" : "border-border"
                    }`}
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    disabled={isLoading}>
                    {showPassword ? (
                      <EyeOff className="w-5 h-5 text-muted hover:text-text" />
                    ) : (
                      <Eye className="w-5 h-5 text-muted hover:text-text" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p role="alert" className="text-red-600 text-sm mt-1">{errors.password}</p>
                )}
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted" />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      disabled={isLoading}
                      className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent bg-white text-text ${
                        errors.confirmPassword
                          ? "border-red-500"
                          : "border-border"
                      }`}
                      placeholder="Confirm your password"
                      required={!isLogin}
                    />
                  </div>
                  {errors.confirmPassword && (
                    <p role="alert" className="text-red-600 text-sm mt-1">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              )}

              {isLogin && (
                <div className="text-right">
                  <a
                    href="#"
                    className="text-sm text-primary hover:text-secondary transition-colors">
                    Forgotten Password?
                  </a>
                </div>
              )}

              {notice && !errors.general && (
                <div
                  role="status"
                  className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg text-sm">
                  {notice}
                </div>
              )}

              {errors.general && (
                <div
                  role="alert"
                  className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{errors.general}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-primary to-secondary text-white font-semibold py-3 rounded-xl hover:opacity-90 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0">
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>{isLogin ? "Logging in..." : "Signing up..."}</span>
                  </div>
                ) : (
                  <span>{isLogin ? "Login" : "Sign Up"}</span>
                )}
              </button>
            </form>

            <p className="text-center text-muted mt-6">
              {isLogin
                ? "Don't have an account? "
                : "Already have an account? "}
              <button
                type="button"
                onClick={toggleAuthMode}
                disabled={isLoading}
                className="text-primary hover:text-secondary font-semibold transition-colors disabled:opacity-50">
                {isLogin ? "Sign Up" : "Login"}
              </button>
            </p>
          </div>
        </div>

        {/* Footer Note */}
        <p className="text-center text-muted text-sm mt-8">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
    </>
  );
};

export default AuthPage;
