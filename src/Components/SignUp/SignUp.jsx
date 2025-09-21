import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { signup } from "../../redux/userSlice"; // <-- use signup action
import { toast } from "react-toastify";

const SignUp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [udata, setUdata] = useState({
  name: "",
  email: "",
  mobile: "",
  password: "",
  cpassword: "",
});


  const [errors, setErrors] = useState({});

  const adddata = (e) => {
    const { name, value } = e.target;
    setUdata((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};

    if (!udata.fname.trim()) newErrors.fname = "Name is required";

    if (!udata.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(udata.email))
      newErrors.email = "Email is not valid";

    if (!udata.mobile) newErrors.mobile = "Mobile number is required";
    else if (!/^\d{10}$/.test(udata.mobile))
      newErrors.mobile = "Mobile must be exactly 10 digits";

    if (!udata.password) newErrors.password = "Password is required";
    else if (udata.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    if (!udata.cpassword) newErrors.cpassword = "Please confirm your password";
    else if (udata.password !== udata.cpassword)
      newErrors.cpassword = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const senddata = (e) => {
    e.preventDefault();
    if (validate()) {
      // Dispatch signup action with all required fields
      dispatch(
  signup({
    name: udata.name,
    email: udata.email,
    mobile: udata.mobile,
    password: udata.password,
  })
);


      // alert("Account created successfully!");
      toast.success("Account created successfully! 🎉"); // ✅ toast on success

      setUdata({
        fname: "",
        email: "",
        mobile: "",
        password: "",
        cpassword: "",
      });

      navigate("/login"); // Redirect to SignIn page
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="flex justify-center cursor-pointer" onClick={() => navigate("/")}>
          <img src="./blacklogoamazon.png" alt="signup" className="h-40" />
        </div>
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-3">

        <form onSubmit={senddata} className="space-y-2">
          <h1 className="text-2xl font-semibold text-gray-800 text-center">
            Create account
          </h1>

          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-1">Your name</label>
            <input
              type="text"
              name="fname"
              value={udata.fname}
              onChange={adddata}
              className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:outline-none ${
                errors.fname ? "border-red-500 focus:ring-red-500" : "focus:ring-yellow-500"
              }`}
            />
            {errors.fname && <p className="text-red-500 text-xs mt-1">{errors.fname}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={udata.email}
              onChange={adddata}
              className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:outline-none ${
                errors.email ? "border-red-500 focus:ring-red-500" : "focus:ring-yellow-500"
              }`}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          {/* Mobile */}
          <div>
            <label className="block text-sm font-medium mb-1">Mobile number</label>
            <input
              type="text"
              name="mobile"
              value={udata.mobile}
              onChange={adddata}
              className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:outline-none ${
                errors.mobile ? "border-red-500 focus:ring-red-500" : "focus:ring-yellow-500"
              }`}
            />
            {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={udata.password}
              onChange={adddata}
              className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:outline-none ${
                errors.password ? "border-red-500 focus:ring-red-500" : "focus:ring-yellow-500"
              }`}
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium mb-1">Re-enter password</label>
            <input
              type="password"
              name="cpassword"
              value={udata.cpassword}
              onChange={adddata}
              className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:outline-none ${
                errors.cpassword ? "border-red-500 focus:ring-red-500" : "focus:ring-yellow-500"
              }`}
            />
            {errors.cpassword && <p className="text-red-500 text-xs mt-1">{errors.cpassword}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg font-medium transition"
          >
            Continue
          </button>
        </form>

        <div className="flex items-center my-3">
          <hr className="flex-grow border-gray-300" />
          <span className="px-2 text-sm text-gray-500">Already have an account?</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        <div className="text-center">
          <NavLink
            to="/login"
            className="w-full inline-block bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-lg font-medium transition"
          >
            Sign in
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
