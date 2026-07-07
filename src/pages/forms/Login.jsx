import { Link } from "react-router-dom";
import "./form.css";
import { useState } from "react";
import { toast } from "react-toastify";
import { FaEyeSlash } from "react-icons/fa";
import { IoEye } from "react-icons/io5";
const Login = () => {
  const [dataForm, setDateForm] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  // handle form data
  const handleSubmit = (e) => {
    e.preventDefault();
    if (dataForm.password.trim() === "" || dataForm.email.trim() === "") {
      return toast.error("all filed is required");
    }
    console.log(dataForm);
  };
  // handle password appear toggle
  const toggleAppearPassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="wrapper">
      <div className="form-container">
        <h2 className="form-title">Login User</h2>
        <form className="form" onSubmit={handleSubmit}>
          <div className="form-div">
            <label htmlFor="email">email</label>
            <input
              type="email"
              name="email"
              id="email"
              value={dataForm.email}
              onChange={(e) =>
                setDateForm({ ...dataForm, email: e.target.value })
              }
            />
          </div>{" "}
          <div className="form-div password-container">
            <label htmlFor="password">password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              id="password"
              value={dataForm.password}
              onChange={(e) =>
                setDateForm({ ...dataForm, password: e.target.value })
              }
            />
            <div className="eye">
              {showPassword ? (
                <IoEye
                  className="fill-eye"
                  onClick={() => toggleAppearPassword()}
                />
              ) : (
                <FaEyeSlash
                  className="slash-eye"
                  onClick={() => toggleAppearPassword()}
                />
              )}
            </div>
          </div>
          <div className="form-div">
            <button className="btn-form">Login</button>
          </div>
        </form>
        <div className="form-div">
          Don't have an account?
          <Link to={"/register"} className="f-link">
            Register Now
          </Link>
        </div>
      </div>
    </div>
  );
};
export default Login;
