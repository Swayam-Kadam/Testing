import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { useFormik } from "formik";
import routesConstants from "@/routes/routesConstants";
import { EmailRequired, EmailValidation } from "@/constants/SchemaValidation";
import { useDispatch } from "react-redux";
import { postResetPassword, setPageLoader } from "../slice/loginSlice";
import { toast } from "react-toastify";
import { useState } from "react";

const ForgotPassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isSubmit, setIsSubmit] = useState(false);
  const formik = useFormik({
    initialValues: { email: "" },
    validationSchema: Yup.object({
      email: Yup.string().email(EmailValidation).required(EmailRequired),
    }),
    onSubmit: (values) => {
      dispatch(setPageLoader(true));
      setIsSubmit(true);
      let payload = { email: values.email?.trim() };
      dispatch(postResetPassword(payload)).then((res) => {
        if (res?.payload?.status === 200) {
          navigate(routesConstants.RESET_PASSWORD);
          toast.success("OTP sent to your email!");
          formik.resetForm();
        }
        dispatch(setPageLoader(false));
        setIsSubmit(false);
      });
    },
  });

  return (
    <div className="forgotPassword_container">
      <div className="forgotPasswordBox">
        <div className="header">
          <h1>Forgot Password?</h1>
          <p>Enter your email to reset your password</p>
        </div>
        <form onSubmit={formik.handleSubmit}>
          <div className="formGroup">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email address"
              className="inputField"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
            />
            {formik.touched.email && formik.errors.email ? (
              <div className="error">{formik.errors.email}</div>
            ) : null}
          </div>

          <button
            type="submit"
            className="submitButton"
            disabled={isSubmit}
            style={{ fontSize: "16px" }}
          >
            {isSubmit ? "Submitting..." : "Reset Password"}
          </button>
        </form>

        <div className="links">
          <Link to={routesConstants?.LOGIN}>Back to Login</Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
