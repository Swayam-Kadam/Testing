import { TagInput } from "rsuite";
import CommonInputTextField from "@/components/common/inputTextField/CommonInputTextField";
import { toast } from "react-toastify";
import { useFormik } from "formik";
import { forwardRef, useEffect, useImperativeHandle } from "react";
import * as Yup from "yup";

// Validation schema for issue setting form
const issueSettingSchema = Yup.object().shape({
  escalation_level: Yup.string().required("Escalation level is required"),
  escalate_after_hrs: Yup.string().required("Escalate hour is required"),
  next_level_after_hrs: Yup.string().required("Next level after hours is required"),
  toEmails: Yup.array()
    .min(1, "At least one escalation email is required")
    .of(Yup.string().email("Invalid email format")),
  ccEmails: Yup.array()
  .min(1, "At least one escalation email is required")
  .of(Yup.string().email("Invalid email format")),
});

const IssueSettingModal = forwardRef((props, ref) => {
  const { data, onAddIssue } = props;
  const isEditMode = !!data?.selectedIssue?.id;

  const initialValues = {
    escalation_level: "",
    escalate_after_hrs: "",
    next_level_after_hrs: "",
    toEmails: [],
    ccEmails: [],
  };

  const onSubmit = (values, { resetForm }) => {
    try {
      // Format data for submission
      let formattedPayload = {
        escalation_level: values.escalation_level,
        escalate_after_hrs: values.escalate_after_hrs,
        next_level_after_hrs: values.next_level_after_hrs,
        // toEmails: values.toEmails,
        // ccEmails: values.ccEmails,
        escalation_emails: values.toEmails,
        cc_emails: values.ccEmails,
      };

      // Pass to parent handler
      if (onAddIssue) {
        onAddIssue(formattedPayload);
      }
      console.log("FormatedData",formattedPayload)
      resetForm();
    } catch (error) {
      console.error("Issue setting error:", error);
      toast.error("Failed to add issue setting");
    }
  };

  const {
    values,
    touched,
    errors,
    handleSubmit,
    handleChange,
    handleBlur,
    setFieldValue,
  } = useFormik({
    initialValues,
    enableReinitialize: true,
    validationSchema: issueSettingSchema,
    onSubmit,
  });

  // Expose submit function to parent using ref
  useImperativeHandle(ref, () => ({
    submitForm: () => handleSubmit(),
  }));

  // Pre-fill form when editing
  useEffect(() => {
    if (data?.selectedIssue) {
      let issue = data?.selectedIssue;
      console.log(issue?.escalation_emails)
      setFieldValue("escalation_level", issue?.escalation_level || "");
      setFieldValue("escalate_after_hrs", issue?.escalate_after_hrs || "");
      setFieldValue("next_level_after_hrs", issue?.next_level_after_hrs || "");
      // setFieldValue("toEmails", issue?.escalation_emails ? issue.escalation_emails.split(',').map(email => email.trim()) : []);
      // setFieldValue("ccEmails", issue?.cc_emails ? issue.cc_emails.split(',').map(email => email.trim()) : []);

       // Handle both array and string formats for emails
    const parseEmails = (emailData) => {
      if (!emailData) return [];
      console.log("isArray:-",Array.isArray(emailData))
      console.log("string:-",typeof emailData === 'string')
      if (Array.isArray(emailData)) return emailData;
      if (typeof emailData === 'string') return emailData.split(',').map(email => email.trim());
      return [];
    };
    
    setFieldValue("toEmails", parseEmails(issue?.escalation_emails));
    setFieldValue("ccEmails", parseEmails(issue?.cc_emails));
    }
  }, [data?.selectedIssue]);

  return (
    <form onSubmit={handleSubmit} className="order-loading-add-product-form">
      <CommonInputTextField
        labelName="Escalate Level"
        id="escalation_level"
        name="escalation_level"
        value={values.escalation_level}
        placeHolder="Enter Escalation level"
        isInvalid={errors.escalation_level && touched.escalation_level}
        errorText={errors.escalation_level}
        onChange={handleChange}
        onBlur={handleBlur}
        required
        requiredText
        mainDiv="mb-3"
      />
      
      <CommonInputTextField
        labelName="Escalate Hour"
        id="escalate_after_hrs"
        name="escalate_after_hrs"
        value={values.escalate_after_hrs}
        placeHolder="Enter Escalate Hour"
        isInvalid={errors.escalate_after_hrs && touched.escalate_after_hrs}
        errorText={errors.escalate_after_hrs}
        onChange={handleChange}
        onBlur={handleBlur}
        required
        requiredText
        mainDiv="mb-3"
      />
      
      <CommonInputTextField
        labelName="Escalate To Next Level(Hrs)"
        id="next_level_after_hrs"
        name="next_level_after_hrs"
        value={values.next_level_after_hrs}
        placeHolder="Enter Next Level After Hours"
        isInvalid={errors.next_level_after_hrs && touched.next_level_after_hrs}
        errorText={errors.next_level_after_hrs}
        onChange={handleChange}
        onBlur={handleBlur}
        required
        requiredText
        mainDiv="mb-3"
      />
      
      <div className="mb-3">
        <label className="form-label text-danger">
          Escalation Emails <span className="text-danger">*</span>
        </label>
        <TagInput
          trigger={["Enter", "Space"]}
          placeholder="Type and press space or enter..."
          value={values.toEmails}
          onChange={(emails) => setFieldValue("toEmails", emails)}
          onBlur={() => handleBlur({ target: { name: 'toEmails' } })}
          style={{
            width: "100%",
            minHeight: "45px",
            ...(touched.toEmails &&
              errors.toEmails && {
                borderColor: "#e84c4d",
                borderRadius: "4px",
                borderStyle: "solid",
                borderWidth: "1px",
                boxShadow: "0 0 0 1px #e84c4d",
                boxSizing: "border-box",
              }),
          }}
        />
        {touched.toEmails && errors.toEmails && (
          <div style={{ color: "red", fontSize: "12px", marginTop: "4px" }}>
            {errors.toEmails}
          </div>
        )}
      </div>

      <div className="mb-3">
        <label className="form-label text-danger">CC Emails</label>
        <TagInput
          trigger={["Enter", "Space"]}
          placeholder="Type and press space or enter..."
          value={values.ccEmails}
          onChange={(emails) => setFieldValue("ccEmails", emails)}
          onBlur={() => handleBlur({ target: { name: 'ccEmails' } })}
          style={{
            width: "100%",
            minHeight: "45px",
            ...(touched.ccEmails &&
              errors.ccEmails && {
                borderColor: "#e84c4d",
                borderRadius: "4px",
                borderStyle: "solid",
                borderWidth: "1px",
                boxShadow: "0 0 0 1px #e84c4d",
                boxSizing: "border-box",
              }),
          }}
        />
        {touched.ccEmails && errors.ccEmails && (
          <div style={{ color: "red", fontSize: "12px", marginTop: "4px" }}>
            {errors.ccEmails}
          </div>
        )}
      </div>
    </form>
  );
});

export default IssueSettingModal;