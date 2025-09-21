import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../redux/userSlice";
import { toast } from "react-toastify";

const SignIn = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const users = useSelector((state) => state.user.users);

  const [logdata, setData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const adddata = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!logdata.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(logdata.email))
      newErrors.email = "Email is not valid";

    if (!logdata.password) newErrors.password = "Password is required";
    else if (logdata.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const senddata = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const user = users.find(
      (u) => u.email === logdata.email && u.password === logdata.password
    );

    if (user) {
      dispatch(login({ email: user.email, password: user.password }));
      toast.success(`Welcome back, ${user.name}! 🎉`);
      navigate("/");
    } else {
      toast.error("Invalid email or password ❌");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="flex justify-center cursor-pointer" onClick={() => navigate("/")}>
        <img
          src="./blacklogoamazon.png"
          alt="Amazon Logo"
          className="h-40 object-contain"
        />
      </div>
      <div className="w-full max-w-sm bg-white rounded-lg shadow-lg p-6 space-y-2">
        <h1 className="text-xl font-medium text-gray-800 text-center">
          Sign in or create account
        </h1>

        <form onSubmit={senddata} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={logdata.email}
              onChange={adddata}
              className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 ${
                errors.email
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-yellow-400"
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={logdata.password}
              onChange={adddata}
              className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 ${
                errors.password
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-yellow-400"
              }`}
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-yellow-400 hover:bg-yellow-500 text-black rounded font-medium transition"
          >
            Continue
          </button>
        </form>

        <p className="text-xs text-gray-600">
          By continuing, you agree to Amazon's{" "}
          <a href="#" className="text-blue-600 underline">
            Conditions of Use
          </a>{" "}
          and{" "}
          <a href="#" className="text-blue-600 underline">
            Privacy Notice
          </a>
          .
        </p>

        <div className="flex items-center my-4">
          <hr className="flex-grow border-gray-300" />
          <span className="px-2 text-sm text-gray-500">New to Amazon?</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        <NavLink
          to="/signup"
          className="w-full inline-block text-center py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded font-medium transition"
        >
          Create your Amazon account
        </NavLink>

        <p className="text-xs text-gray-500 text-center mt-2">
          Buying for work?{" "}
          <a href="#" className="text-blue-600 underline">
            Create a free business account
          </a>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
