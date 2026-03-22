import React, { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import routesConstants from "@/routes/routesConstants";
import CommonInputTextField from "@/components/common/inputTextField/CommonInputTextField";
import CommonTextAreaField from "@/components/common/inputTextField/CommonTextAreaField";
import CommonButton from "@/components/common/buttons/CommonButton";
import { useDispatch } from "react-redux";
import { postSignup, setPageLoader } from "../slice/loginSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { IssueEscalatorLogo } from "@/constants/images";

const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isSubmit, setIsSubmit] = useState(false);
  const initialValues = {
    companyName: "",
    name: "",
    email: "",
    title: "",
    mobile: "",
    address: "",
    city: "",
    state: "",
    country: "",
    zip: "",
    agree: false,
  };

  const validationSchema = Yup.object({
    companyName: Yup.string().required("Company name is required."),
    name: Yup.string().required("Name is required."),
    email: Yup.string()
      .email("Invalid email format.")
      .required("Email is required."),
    title: Yup.string().required("Title is required."),
    mobile: Yup.string()
      .matches(/^[0-9]+$/, "Must be only digits.")
      .min(8, "Must be at least 8 digits.")
      .required("Mobile number is required."),
    address: Yup.string().required("Address is required."),
    city: Yup.string().required("City is required."),
    state: Yup.string().required("State is required."),
    country: Yup.string().required("Country is required."),
    zip: Yup.string().required("ZIP code is required."),
    agree: Yup.boolean().oneOf([true], "You must accept terms & conditions."),
  });

  const onSubmit = (values) => {
    dispatch(setPageLoader(true));
    setIsSubmit(true);
    let payload = {
      name: values?.name,
      email: values?.email,
      company_name: values?.companyName,
      phone: values?.mobile,
      title: values?.title,
      address: values?.address,
      city: values?.city,
      state: values?.state,
      country: values?.country,
      zip: values?.zip,
      agree: values?.agree,
    };
    dispatch(postSignup(payload)).then((res) => {
      if (res?.payload?.status === 201) {
        navigate(routesConstants.LOGIN);
        toast.success("We’ve sent your login password to your email. Kindly check your inbox and proceed to log in.");
      }
      setIsSubmit(false);
      dispatch(setPageLoader(false));
    });
  };

  return (
    <div className="signup-container d-flex justify-content-center align-items-center">
      <div className="signup-card p-4 shadow-lg rounded">
        <div className="text-center mb-3">
          {/* <h2 className="pro">
            Issue <span className="logo">Escalator</span>
          </h2> */}
          <img
            src={IssueEscalatorLogo}
            alt="Issue-escalator-logo"
            style={{ height: "120px", width: "150px" }}
          />
          <p className="mt-2">Please sign up to continue</p>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={onSubmit}
        >
          {({ values, errors, touched, handleChange, handleBlur }) => (
            <Form>
              {/* Company Name */}
              <div className="row mb-3">
                <div className="col">
                  <CommonInputTextField
                    labelName="Company Name"
                    id="companyName"
                    name="companyName"
                    value={values.companyName}
                    placeHolder="Enter company name"
                    isInvalid={errors.companyName && touched.companyName}
                    errorText={errors.companyName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    requiredText
                  />
                </div>
              </div>

              {/* Name + Email */}
              <div className="row mb-3">
                <div className="col">
                  <CommonInputTextField
                    labelName="Name"
                    id="name"
                    name="name"
                    value={values.name}
                    placeHolder="Enter your name"
                    isInvalid={errors.name && touched.name}
                    errorText={errors.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    requiredText
                  />
                </div>
                <div className="col">
                  <CommonInputTextField
                    labelName="Email"
                    id="email"
                    name="email"
                    value={values.email}
                    placeHolder="Enter your email"
                    isInvalid={errors.email && touched.email}
                    errorText={errors.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    requiredText
                  />
                </div>
              </div>

              {/* Title + Mobile */}
              <div className="row mb-3">
                <div className="col">
                  <CommonInputTextField
                    labelName="Title"
                    id="title"
                    name="title"
                    value={values.title}
                    placeHolder="Enter your title"
                    isInvalid={errors.title && touched.title}
                    errorText={errors.title}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    requiredText
                  />
                </div>
                <div className="col d-flex align-items-center">
                  {/* <span className="country-code me-2">+1</span> */}
                  <CommonInputTextField
                    labelName="Mobile Number"
                    id="mobile"
                    name="mobile"
                    value={values.mobile}
                    placeHolder="Enter mobile number"
                    isInvalid={errors.mobile && touched.mobile}
                    errorText={errors.mobile}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    requiredText
                  />
                </div>
              </div>

              {/* Address */}
              <div className="mb-3">
                <CommonTextAreaField
                  labelName="Address"
                  id="address"
                  name="address"
                  labelClass="label"
                  placeHolder="Enter address"
                  required
                  value={values.address}
                  isInvalid={errors.address && touched.address}
                  errorText={errors.address}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  requiredText
                />
              </div>

              {/* City + State */}
              <div className="row mb-3">
                <div className="col">
                  <CommonInputTextField
                    labelName="City"
                    id="city"
                    name="city"
                    value={values.city}
                    placeHolder="Enter city"
                    isInvalid={errors.city && touched.city}
                    errorText={errors.city}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    requiredText
                  />
                </div>
                <div className="col">
                  <CommonInputTextField
                    labelName="State"
                    id="state"
                    name="state"
                    value={values.state}
                    placeHolder="Enter state"
                    isInvalid={errors.state && touched.state}
                    errorText={errors.state}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    requiredText
                  />
                </div>
              </div>

              {/* Country + ZIP */}
              <div className="row mb-3">
                <div className="col">
                  <CommonInputTextField
                    labelName="Country"
                    id="country"
                    name="country"
                    value={values.country}
                    placeHolder="Enter country"
                    isInvalid={errors.country && touched.country}
                    errorText={errors.country}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    requiredText
                  />
                </div>
                <div className="col">
                  <CommonInputTextField
                    labelName="ZIP"
                    id="zip"
                    name="zip"
                    value={values.zip}
                    placeHolder="Enter ZIP code"
                    isInvalid={errors.zip && touched.zip}
                    errorText={errors.zip}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    requiredText
                  />
                </div>
              </div>

              {/* Terms & Conditions */}
              <div className="form-check mb-3">
                <input
                  type="checkbox"
                  id="agree"
                  name="agree"
                  className="form-check-input"
                  checked={values.agree}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <label className="form-check-label" htmlFor="agree">
                  I have read and agree to the{" "}
                  <a
                    href={routesConstants.PRIVACY_POLICY}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="policy-link"
                  >
                    Privacy Policy
                  </a>{" "}
                  and{" "}
                  <a
                    href={routesConstants.TERMS_CONDITION}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="policy-link"
                  >
                    Terms & Conditions
                  </a>
                  .
                </label>
                {errors.agree && touched.agree && (
                  <div className="error">{errors.agree}</div>
                )}
              </div>

              <CommonButton
                type="submit"
                className={"w-100 d-flex justify-content-center"}
                onClick={() => {}}
                isDisabled={isSubmit}
                style={{ fontSize: "16px" }}
              >
                {isSubmit ? "Submitting..." : "SIGN UP"}
              </CommonButton>
              <hr />
              <div className="text-center mt-3">
                <a
                  onClick={() => navigate(routesConstants.LOGIN)}
                  className="sign-in"
                >
                  Already have an account?
                  <br />
                  Sign in
                </a>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Signup;
