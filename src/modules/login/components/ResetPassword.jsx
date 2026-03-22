import {
  ConfirmPasswordRequired,
  EmailRequired,
  EmailValidation,
  NewPasswordRequired,
  OTPRequired,
  OTPValidation,
  PasswordMismatch,
  PasswordValidation,
} from "@/constants/SchemaValidation";
import routesConstants from "@/routes/routesConstants";
import { useFormik } from "formik";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import * as Yup from "yup";
import { useRef, useState } from "react";
import { postVerifyResetPassword, setPageLoader } from "../slice/loginSlice";
import { toast } from "react-toastify";

const ResetPassword = () => {
  const dispatch = useDispatch();
  const [isSubmit, setIsSubmit] = useState(false);
  const inputRefs = useRef([]);

  const formik = useFormik({
    initialValues: {
      email: "",
      otp: "",
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().email(EmailValidation).required(EmailRequired),
      otp: Yup.string().length(6, OTPValidation).required(OTPRequired),
      newPassword: Yup.string()
        .min(6, PasswordValidation)
        .required(NewPasswordRequired),
      confirmPassword: Yup.string()
        .required(ConfirmPasswordRequired)
        .oneOf([Yup.ref("newPassword"), null], PasswordMismatch),
    }),
    onSubmit: (values) => {
      dispatch(setPageLoader(true));
      setIsSubmit(true);
      let payload = {
        email: values.email?.trim(),
        otp: values?.otp,
        current_password: values?.currentPassword,
        new_password: values?.newPassword,
        confirm_password: values?.confirmPassword,
      };
      dispatch(postVerifyResetPassword(payload)).then((res) => {
        if (res?.payload?.status === 200) {
          toast.success("Password reset successfully!");
          formik.resetForm();
        }
        dispatch(setPageLoader(false));
        setIsSubmit(false);
      });
    },
  });

  // Handle OTP change
  const handleOtpChange = (e, index) => {
    const value = e.target.value.replace(/\D/g, ""); // digits only
    let otpArray = formik.values.otp.split("");

    if (value) {
      otpArray[index] = value[value.length - 1]; // take last digit
      const newOtp = otpArray.join("").padEnd(6, "");
      formik.setFieldValue("otp", newOtp);

      // Move focus to next
      if (index < 5) {
        inputRefs.current[index + 1].focus();
      }
    } else {
      otpArray[index] = "";
      formik.setFieldValue("otp", otpArray.join(""));
    }
  };

  // Handle key down for backspace
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      let otpArray = formik.values.otp.split("");
      if (otpArray[index]) {
        otpArray[index] = "";
        formik.setFieldValue("otp", otpArray.join(""));
      } else if (index > 0) {
        otpArray[index - 1] = "";
        formik.setFieldValue("otp", otpArray.join(""));
        inputRefs.current[index - 1].focus();
      }
    }
  };

  // Handle paste
  const handlePaste = (e) => {
    e.preventDefault();
    let pasteData = e.clipboardData.getData("text").replace(/\D/g, ""); // only digits
    pasteData = pasteData.slice(0, 6); // max 6
    formik.setFieldValue("otp", pasteData);

    // Fill inputs
    pasteData.split("").forEach((digit, i) => {
      if (inputRefs.current[i]) {
        inputRefs.current[i].value = digit;
      }
    });

    // Focus last filled box
    if (inputRefs.current[pasteData.length - 1]) {
      inputRefs.current[pasteData.length - 1].focus();
    }
  };

  return (
    <div className="forgotPassword_container">
      <div className="forgotPasswordBox">
        <div className="header">
          <h1>Reset Password?</h1>
          <p>Enter your detail to reset your password</p>
        </div>
        <form onSubmit={formik.handleSubmit}>
          {/* Email */}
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

          {/* OTP */}
          <div className="formGroup">
            <label htmlFor="otp">Enter OTP</label>
            <div
              className="otpContainer"
              onPaste={handlePaste} // paste handling
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <input
                  key={i}
                  type="text"
                  maxLength="1"
                  className="otpBox"
                  value={formik.values.otp[i] || ""}
                  onChange={(e) => handleOtpChange(e, i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  ref={(el) => (inputRefs.current[i] = el)}
                />
              ))}
            </div>
            {formik.touched.otp && formik.errors.otp ? (
              <div className="error">{formik.errors.otp}</div>
            ) : null}
          </div>

          {/* Current Password */}
          <div className="formGroup">
            <label htmlFor="newPassword">Current Password</label>
            <input
              type="password"
              id="currentPassword"
              name="currentPassword"
              placeholder="Enter your current password"
              value={formik.values.currentPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.currentPassword && formik.errors.currentPassword ? (
              <div className="error">{formik.errors.currentPassword}</div>
            ) : null}
          </div>

          {/* New Password */}
          <div className="formGroup">
            <label htmlFor="newPassword">New Password</label>
            <input
              type="password"
              id="newPassword"
              name="newPassword"
              placeholder="Enter your new password"
              value={formik.values.newPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.newPassword && formik.errors.newPassword ? (
              <div className="error">{formik.errors.newPassword}</div>
            ) : null}
          </div>

          {/* Confirm Password */}
          <div className="formGroup">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm your new password"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.confirmPassword && formik.errors.confirmPassword ? (
              <div className="error">{formik.errors.confirmPassword}</div>
            ) : null}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="submitButton"
            style={{ fontSize: "16px" }}
          >
            Submit
          </button>
        </form>

        <div className="links">
          <Link to={routesConstants?.LOGIN}>Back to Login</Link>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
