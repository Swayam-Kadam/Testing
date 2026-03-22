import React, { useEffect, useRef, useState } from "react";
import { Formik, Form } from "formik";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import * as Yup from "yup";
import PageLoader from "@/components/common/loaders/PageLoader";
import {
  getUserProfile,
  updateProfile,
} from "@/modules/login/slice/loginSlice";
import { useDispatch, useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencilAlt } from "@fortawesome/free-solid-svg-icons";
import CommonInputTextField from "@/components/common/inputTextField/CommonInputTextField";
import CommonTextAreaField from "@/components/common/inputTextField/CommonTextAreaField";
import CommonButton from "@/components/common/buttons/CommonButton";
import { toast } from "react-toastify";
import moment from "moment";
import conf from "@/conf/conf";

const UpdateProfileSchema = Yup.object().shape({
  companyName: Yup.string().required("Company name is required."),
  name: Yup.string().required("Name is required."),
  title: Yup.string().required("Title is required."),
  phone: Yup.string()
    .matches(/^[0-9]+$/, "Must be only digits.")
    .min(8, "Must be at least 8 digits.")
    .required("Mobile number is required."),
  address: Yup.string().required("Address is required."),
  city: Yup.string().required("City is required."),
  state: Yup.string().required("State is required."),
  country: Yup.string().required("Country is required."),
  zip: Yup.string().required("ZIP code is required."),
});

const Profile = () => {
  const dispatch = useDispatch();
  const { userProfile, userProfileLoading } = useSelector((state) => ({
    userProfile: state?.login?.userProfile,
    userProfileLoading: state?.login?.userProfileLoading,
  }));
  const fileInputRef = useRef(null);
  const companyFileInputRef = useRef(null); // Add this
  const [isSubmit, setIsSubmit] = useState(false);
  const [selectedImage, setSelectedImage] = useState();
  const [selectedCompanyLogo,setSelectedCompanyLogo] = useState()
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedComapanyFile,setSelectedComapanyFile] = useState(null)

  useEffect(() => {
    dispatch(getUserProfile()).then((res) => {
      if (res?.payload?.data?.profile_image) {
        const url = `${conf.ImageURL}${res?.payload?.data?.profile_image}`;
        setSelectedImage(url);
      }
      if (res?.payload?.data?.company_logo) {
        const url = `${conf.ImageURL}${res?.payload?.data?.company_logo}`;
        setSelectedCompanyLogo(url);
      }
    });
  }, []);

  const handleSubmit = (values) => {
    setIsSubmit(true);
    const formData = new FormData();
    formData.append("name", values?.name || "");
    formData.append("phone", values?.phone || "");
    formData.append("company_name", values?.companyName || "");
    formData.append("title", values?.title || "");
    formData.append("address", values?.address || "");
    formData.append("city", values?.city || "");
    formData.append("state", values?.state || "");
    formData.append("country", values?.country || "");
    formData.append("zip_code", values?.zip || "");
    if (selectedFile instanceof File) {
      formData.append("profile_image", selectedFile);
    }
    if(selectedComapanyFile instanceof File){
      formData.append("company_logo",selectedComapanyFile)
    }

    dispatch(updateProfile(formData)).then((res) => {
      if (res?.payload?.status === 200) {
        toast.success("Profile updated successfully");
        dispatch(getUserProfile());
      }
      setIsSubmit(false);
    });
  };
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
      setSelectedFile(file);
    }
  };

  const handleCompanyImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedCompanyLogo(URL.createObjectURL(file));
      setSelectedComapanyFile(file);
    }
  };
  return (
    <>
      {userProfileLoading ? (
        <PageLoader loadingState />
      ) : (
        <Container className="my-5">
          <Row className="justify-content-center">
            <Col md={8} lg={10} className="row">
              <Card className="profile-card p-4 shadow-lg">
                <h2 className="mb-4 text-center">Profile</h2>

                <Formik
                  initialValues={{
                    companyName: userProfile?.company_name,
                    name: userProfile?.name,
                    email: userProfile?.email,
                    phone: userProfile?.phone,
                    last_synced: userProfile?.last_synced,
                    address: userProfile?.address,
                    city: userProfile?.city,
                    state: userProfile?.state,
                    zip: userProfile?.zip_code,
                    country: userProfile?.country,
                    title: userProfile?.title,
                  }}
                  validationSchema={UpdateProfileSchema}
                  onSubmit={handleSubmit}
                >
                  {({ values, errors, touched, handleChange, handleBlur }) => (
                    <Form>
                      <div className="flex">
                      {/* Profile Image Section */}
                      <div className="text-center mb-5 profile-image-container">
                        <div className="profile-image-wrapper mx-auto">
                          <img
                            src={selectedImage}
                            alt="Profile"
                            className="rounded-circle profile-img"
                          />
                          <div className="edit-icon">
                            {/* <FontAwesomeIcon icon={faPencilAlt} /> */}
                            <label htmlFor="imageInput" className="icon-btn">
                              ✏️
                            </label>
                            <input
                              type="file"
                              id="imageInput"
                              name="profile_image"
                              accept="image/*"
                              style={{
                                display: "none",
                                opacity: "0",
                              }}
                              ref={companyFileInputRef}
                              onChange={handleImageChange}
                            />
                          </div>
                        </div>
                        <p className="mt-3 fw-bold text-muted">Profile Image</p>
                      </div>

                      {/* Comapny Logo Image Section */}
                      <div className="text-center mb-5 profile-image-container">
                        <div className="profile-image-wrapper mx-auto">
                          <img
                            src={selectedCompanyLogo}
                            alt="Comapany Logo"
                            className="rounded-circle profile-img"
                          />
                          <div className="edit-icon">
                            {/* <FontAwesomeIcon icon={faPencilAlt} /> */}
                            <label htmlFor="companyimageInput" className="icon-btn">
                              ✏️
                            </label>
                            <input
                              type="file"
                              id="companyimageInput"
                              name="company_logo"
                              accept="image/*"
                              style={{
                                display: "none",
                                opacity: "0",
                              }}
                              ref={fileInputRef}
                              onChange={handleCompanyImageChange}
                            />
                          </div>
                        </div>
                        <p className="mt-3 fw-bold text-muted">Company Image</p>
                      </div>
                      </div>
                      <div className="profile-form-container">
                        <Col lg={5}>
                          {/* Company Name */}
                          <CommonInputTextField
                            labelName="Company Name"
                            id="companyName"
                            name="companyName"
                            value={values.companyName}
                            placeHolder="Enter company name"
                            isInvalid={
                              errors.companyName && touched.companyName
                            }
                            errorText={errors.companyName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            required
                            requiredText
                            mainDiv="mb-3"
                          />

                          {/* Name */}
                          <CommonInputTextField
                            labelName="Name"
                            id="name"
                            name="name"
                            value={values.name}
                            placeHolder="Enter name"
                            isInvalid={errors.name && touched.name}
                            errorText={errors.name}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            required
                            requiredText
                            mainDiv="mb-3"
                          />

                          {/* Title */}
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
                            mainDiv="mb-3"
                          />

                          {/* Email (Read-only) */}
                          <CommonInputTextField
                            labelName="Email"
                            id="email"
                            name="email"
                            value={values.email}
                            placeHolder="Email"
                            disabled
                            mainDiv="mb-3"
                          />

                          {/* Phone */}
                          <CommonInputTextField
                            labelName="Phone"
                            id="phone"
                            name="phone"
                            type="number"
                            value={values.phone}
                            placeHolder="Enter phone number"
                            isInvalid={errors.phone && touched.phone}
                            errorText={errors.phone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            required
                            requiredText
                            mainDiv="mb-3"
                          />

                          {/* Last Sync (Read-only) */}
                          <CommonInputTextField
                            labelName="Last Synced"
                            id="last_synced"
                            name="last_synced"
                            value={moment(values?.last_synced).format(
                              "DD MMMM YYYY [at] hh:mm A"
                            )}
                            placeHolder="Email"
                            disabled
                            mainDiv="mb-3"
                          />
                        </Col>
                        <Col lg={5}>
                          {/* Address */}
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
                            mainDiv="mb-3"
                          />

                          {/* City */}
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
                            mainDiv="mb-3"
                          />

                          {/* State */}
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
                            mainDiv="mb-3"
                          />

                          {/* Zip Code */}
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
                            mainDiv="mb-3"
                          />

                          {/* Country */}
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
                            mainDiv="mb-3"
                          />
                        </Col>
                      </div>
                      <CommonButton type="submit" isDisabled={isSubmit}>
                        {isSubmit ? "Submitting..." : "Update Profile"}
                      </CommonButton>
                    </Form>
                  )}
                </Formik>
              </Card>
            </Col>
          </Row>
        </Container>
      )}
    </>
  );
};

export default Profile;
