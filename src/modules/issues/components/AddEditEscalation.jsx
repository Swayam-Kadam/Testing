import CustomSelect from "@/components/common/dropdown/CustomSelect";
import { Formik, Form } from "formik";
import { ISSUE_LEVEL_CHOICES } from "../constant";
import { useDispatch } from "react-redux";
import { updateIssueLevel } from "../slice";
import { toast } from "react-toastify";
import * as Yup from "yup";

const issueLevelSchema = Yup.object().shape({
  issueLevel: Yup.string().required("Issue Level is required."),
});
const AddEditEscalation = ({ escalatorFormik, data, handleClose }) => {
  const dispatch = useDispatch();

  return (
    <>
      <Formik
        initialValues={{
          issueLevel: data?.issueLevel ? data?.issueLevel : "",
        }}
        validationSchema={issueLevelSchema}
        innerRef={escalatorFormik}
        onSubmit={(values, { resetForm }) => {
          let payload = {
            issueLevel: values?.issueLevel,
          };
          dispatch(updateIssueLevel({ payload, id: data?.id })).then((res) => {
            if (res?.payload?.status === 200) {
              toast.success("Issue level set successfully.");
              handleClose();
              resetForm();
            }
          });
        }}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          setFieldValue,
          handleSubmit,
        }) => (
          <Form className="create-issue-form" style={{ minHeight: "250px" }}>
            <CustomSelect
              label="Issue Level"
              name="issueLevel"
              value={ISSUE_LEVEL_CHOICES?.find(
                (item) => item?.value === values?.issueLevel
              )}
              onChange={(option) => setFieldValue("issueLevel", option?.value)}
              options={ISSUE_LEVEL_CHOICES}
              placeholder="Select issue level"
              error={touched.issueLevel && errors.issueLevel}
              errorText={errors?.issueLevel}
              required
            />
          </Form>
        )}
      </Formik>
    </>
  );
};

export default AddEditEscalation;
