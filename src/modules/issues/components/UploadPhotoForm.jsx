// components/UploadPhotoForm.jsx
import { Formik, Form } from "formik";
import * as Yup from "yup";
import ImageVideoDropzone from "@/components/common/dropzone/ImageVideoDropzone";

// Photo Modal Formik Schema
export const PhotoSchema = Yup.object().shape({
  compliancePhotos: Yup.array(),
  nonCompliancePhotos: Yup.array(),
});

const UploadPhotoForm = ({ 
  formikRef, 
  issueData, 
  onSubmit,
  initialValues 
}) => {
  return (
    <Formik
      innerRef={formikRef}
      initialValues={initialValues || {
        compliancePhotos: [],
        nonCompliancePhotos: [],
      }}
      validationSchema={PhotoSchema}
      onSubmit={onSubmit}
    >
      {({
        values,
        errors,
        touched,
        setFieldValue,
      }) => (
        <Form className="photo-upload-form">
          <div className="escalation-photo-modal">
            <div className="mb-4">
              <h5>Issue: {issueData?.title}</h5>
              <p className="text-muted">ID: {issueData?.display_id}</p>
            </div>
            
            <div className="mb-4">
              <ImageVideoDropzone
                label="Compliance Photo"
                accept="image/*"
                multiple={true}
                maxFiles={5}
                value={values.compliancePhotos}
                onChange={(files) => setFieldValue("compliancePhotos", files)}
                error={touched.compliancePhotos && errors.compliancePhotos}
              />
            </div>

            <div className="mb-4">
              <ImageVideoDropzone
                label="Non-Compliance Photo"
                accept="image/*"
                multiple={true}
                maxFiles={5}
                value={values.nonCompliancePhotos}
                onChange={(files) => setFieldValue("nonCompliancePhotos", files)}
                error={touched.nonCompliancePhotos && errors.nonCompliancePhotos}
              />
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default UploadPhotoForm;