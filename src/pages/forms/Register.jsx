import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaEyeSlash } from "react-icons/fa";
import { IoEye } from "react-icons/io5";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [dataForm, setDateForm] = useState({
    email: "",
    password: "",
    password_con: "",
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    if (dataForm.password.trim().length < 6) {
      return toast.error("password is too short");
    }
    if (dataForm.password.trim() !== dataForm.password_con.trim()) {
      return toast.error("password did not match");
    }
    if (
      dataForm.password.trim() === "" ||
      dataForm.email.trim() === "" ||
      dataForm.password_con.trim() === ""
    ) {
      return toast.error("all filed is required");
    }
    console.log(dataForm);
  };

  // handle password appear toggle
  const toggleAppearPassword = () => {
    setShowPassword((prev) => !prev);
  };

  // handle password appear toggle
  const toggleAppearPassword2 = () => {
    setShowPassword2((prev) => !prev);
  };

  return (
    <div className="wrapper">
      <div className="form-container">
        <h2 className="form-title">Register User</h2>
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
          <div className="form-div  password-container">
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
          <div className="form-div  password-container">
            <label htmlFor="password-conf">confirm password</label>
            <input
              type={showPassword2 ? "text" : "password"}
              name="password-con"
              id="password-con"
              value={dataForm.password_con}
              onChange={(e) =>
                setDateForm({ ...dataForm, password_con: e.target.value })
              }
            />
            <div className="eye">
              {showPassword2 ? (
                <IoEye
                  className="fill-eye"
                  onClick={() => toggleAppearPassword2()}
                />
              ) : (
                <FaEyeSlash
                  className="slash-eye"
                  onClick={() => toggleAppearPassword2()}
                />
              )}
            </div>
          </div>
          <div className="form-div">
            <button className="btn-form">Register</button>
          </div>
        </form>
        <div className="form-div">
          you have an account?
          <Link to={"/login"} className="f-link">
            Login Now
          </Link>
        </div>
      </div>
    </div>
  );
};
export default Register;
