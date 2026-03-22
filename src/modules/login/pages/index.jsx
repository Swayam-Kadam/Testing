import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { useFormik } from "formik";
import routesConstants from "@/routes/routesConstants";
import { getLogin, setPageLoader } from "../slice/loginSlice";
import {
  EmailRequired,
  EmailValidation,
  PasswordRequired,
  PasswordValidation,
} from "@/constants/SchemaValidation";
import { toast } from "react-toastify";
import { IssueEscalatorLogo } from "@/constants/images";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const initialValues = {
    email: "msl.avataratechnobiz@gmail.com",
    password: "xNC8weSs5b",
  };

  const validationSchema = Yup.object({
    email: Yup.string().email(EmailValidation).required(EmailRequired),
    password: Yup.string()
      .min(6, PasswordValidation)
      .required(PasswordRequired),
  });

  const onSubmit = async () => {
    //Handle page loader
    dispatch(setPageLoader(true));
    //get login
    setIsLoading(true);
    dispatch(
      getLogin({
        email: values.email?.trim(),
        password: values.password?.trim(),
      })
    ).then((res) => {
      //Handle page loader
      if (res?.payload?.access) {
        navigate(routesConstants?.DASHBOARD);
        toast.success("Login Successfully");
      }
      dispatch(setPageLoader(false));
      setIsLoading(false);
    });
  };

  const { values, touched, errors, handleSubmit, handleChange, handleBlur } =
    useFormik({
      initialValues,
      validationSchema,
      onSubmit,
    });

  return (
    <div className="login_container">
      <div className="loginBox">
        <div className="header">
          {/* <h1>Welcome!</h1> */}
          <img
            src={IssueEscalatorLogo}
            alt="Issue-Escalator-Logo"
            style={{ height: "120px", width: "150px" }}
          />
          <p className="mt-2">Please sign in to continue</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="formGroup">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email address"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.email && errors.email ? (
              <div className="error">{errors.email}</div>
            ) : null}
          </div>

          <div className="formGroup">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.password && errors.password ? (
              <div className="error">{errors.password}</div>
            ) : null}
          </div>

          <button
            type="submit"
            className="submitButton"
            disabled={isLoading}
            style={{ fontSize: "16px" }}
          >
            Sign In
          </button>
        </form>
        <div className="links">
          <Link to={routesConstants?.FORGOT_PASSWORD}>Forgot Password?</Link>
        </div>
        <div className="seprate-line">
          <hr />
        </div>
        <div className="sign-up-link">
          <Link className="mb-0" to={routesConstants.SIGNUP}>
            Don’t have a account? <br />
            Sign up now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
