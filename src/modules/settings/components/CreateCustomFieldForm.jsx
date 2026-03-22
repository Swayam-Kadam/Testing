// import { Formik, Form } from "formik";
// import { useState } from "react";
// import * as Yup from "yup";
// import CustomSelect from "@/components/common/dropdown/CustomSelect";
// import CommonInputTextField from "@/components/common/inputTextField/CommonInputTextField";
// import CommonModal from "@/components/common/modal/CommonModal";
// import AddIcon from "@mui/icons-material/Add";
// import { toast } from "react-toastify";
// import CommonTextAreaField from "@/components/common/inputTextField/CommonTextAreaField";
// import CommonButton from "@/components/common/buttons/CommonButton";
// import { Trash } from "lucide-react";

// const fieldTypeOptions = [
//   { value: "Dropdown", label: "Dropdown" },
//   { value: "Numeric", label: "Numeric" },
//   { value: "Paragraph", label: "Paragraph" },
//   { value: "Text", label: "Text" },
// ];

// const createSchema = Yup.object().shape({
//   title: Yup.string().required("Title is required."),
//   field_type: Yup.string().required("Field type is required."),
//   description: Yup.string().required("Description is required."),
// });

// const CreateCustomFieldForm = ({ formRef, handleClose, onSubmit }) => {
//   const [customOptions, setCustomOptions] = useState([]);
//   const [newOptionText, setNewOptionText] = useState("");
//   const [showAddOption, setShowAddOption] = useState(false);

//   const getInitialValues = () => {
//     return {
//       title: "",
//       field_type: "",
//       description: "",
//     };
//   };

//   const handleSubmit = (values, { resetForm }) => {
//     // Validate dropdown options
//     if (values.field_type === "Dropdown" && customOptions.length === 0) {
//       // toast.error("At least one option is required for Dropdown field type");
//       return;
//     }

//     const payload = {
//       title: values.title,
//       field_type: values.field_type,
//       description: values.description,
//       options: customOptions,
//     };

//     console.log("Form submitted with payload:", payload);
    
//     // Call the onSubmit prop if provided
//     if (onSubmit) {
//       onSubmit(payload);
//     } else {
//       // Default success handling
//       toast.success("Custom field created successfully!");
//       handleClose();
//       resetForm();
//       setCustomOptions([]);
//       setNewOptionText("");
//       setShowAddOption(false);
//     }
//   };

//   const handleAddNewOption = () => {
//     if (newOptionText.trim() === "") {
//       toast.error("Please enter an option text");
//       return;
//     }

//     if (customOptions.includes(newOptionText.trim())) {
//       toast.error("This option already exists");
//       return;
//     }

//     setCustomOptions(prev => [...prev, newOptionText.trim()]);
//     setNewOptionText("");
//   };

//   const handleRemoveOption = (optionToRemove) => {
//     setCustomOptions(prev => prev.filter(option => option !== optionToRemove));
//   };

//   return (
//     <Formik
//       initialValues={getInitialValues()}
//       validationSchema={createSchema}
//       innerRef={formRef}
//       onSubmit={handleSubmit}
//     >
//       {({
//         values,
//         errors,
//         touched,
//         handleChange,
//         handleBlur,
//         setFieldValue,
//         handleSubmit,
//       }) => (
//         <Form className="create-custom-field-form">
//           {/* Title Field */}
//           <div className="mb-3">
//             <label className="form-label fw-bold required">
//               Customised field title<span style={{color:'red'}}>*</span>
//             </label>
//             <CommonInputTextField
//               name="title"
//               type="text"
//               placeholder="Enter customised field title"
//               value={values.title}
//               onChange={handleChange}
//               onBlur={handleBlur}
//               isInvalid={touched.title && errors.title}
//               errorText={errors.title}
//               required
//             />
//           </div>

//           {/* Field Type Dropdown */}
//           <div className="mb-3">
//             <label className="form-label fw-bold required">
//               Customised field type<span style={{color:'red'}}>*</span>
//             </label>
//             <CustomSelect
//               name="field_type"
//               value={fieldTypeOptions.find(
//                 (item) => item?.value === values.field_type
//               )}
//               onChange={(option) => {
//                 setFieldValue("field_type", option?.value || "");
//                 // Show "Add new Option" only when Dropdown is selected
//                 setShowAddOption(option?.value === "Dropdown");
//                 // Clear custom options when field type changes
//                 if (option?.value !== "Dropdown") {
//                   setCustomOptions([]);
//                 }
//               }}
//               options={fieldTypeOptions}
//               placeholder="Select field type"
//               error={touched.field_type && errors.field_type}
//               errorText={errors.field_type}
//               required
//             />
//           </div>

//           {/* Options Section (Only shown when Dropdown is selected) */}
//           {showAddOption && (
//             <div className="mb-3">
//               <label className="form-label fw-bold required">Options<span style={{color:'red'}}>*</span></label>
              
//               {/* Display Added Options */}
//               {customOptions.length > 0 && (
//                 <div className="mb-3">
//                   {customOptions.map((option, index) => (
//                     <div
//                       key={index}
//                       className="d-flex justify-content-between align-items-center py-2 px-3 mb-2 border rounded"
//                       style={{ backgroundColor: "#f8f9fa" }}
//                     >
//                       <span>{option}</span>
//                       <button
//                         type="button"
//                         className="btn btn-link text-danger p-0"
//                         onClick={() => handleRemoveOption(option)}
//                         style={{ textDecoration: "none" }}
//                       >
//                         <Trash/>
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               )}

              

//               {/* Add New Option Input */}
//               <div className="d-flex align-items-center gap-2">
//                 <CommonInputTextField
//                   name="newOption"
//                   type="text"
//                   placeholder="Enter option"
//                   value={newOptionText}
//                   onChange={(e) => setNewOptionText(e.target.value)}
//                   onKeyPress={(e) => {
//                     if (e.key === 'Enter') {
//                       e.preventDefault();
//                       handleAddNewOption();
//                     }
//                   }}
//                   isInvalid={customOptions.length === 0}
//                 />
//                 <div>
//                 <CommonButton
//                   type="button"
//                   onClick={handleAddNewOption}
//                   style={{padding:'0.5rem'}}
//                 >
//                   <AddIcon fontSize="small" />
//                   Add new option
//                 </CommonButton>
//                 </div>
//               </div>
//               {/* Validation Error for Options */}
//               {customOptions.length === 0 && (
//                 <div className="text-danger mb-2" style={{ fontSize: "0.875rem" }}>
//                   At least one option is required for Dropdown field type
//                 </div>
//               )}
//             </div>
//           )}

//           {/* Description Field */}
//           <div className="mb-3">
//             <label className="form-label fw-bold">Description</label>
//             <CommonTextAreaField
//               name="description"
//               type="textarea"
//               placeholder="Add the field's purpose"
//               value={values.description}
//               onChange={handleChange}
//               onBlur={handleBlur}
//               isInvalid={touched.description && errors.description}
//               errorText={errors.description}
//               rows={3}
//             />
//           </div>

//           {/* Hidden submit button for formRef access */}
//           <button type="submit" style={{ display: "none" }}>
//             Submit
//           </button>
//         </Form>
//       )}
//     </Formik>
//   );
// };

// export default CreateCustomFieldForm;



import { Formik, Form } from "formik";
import { useState, useEffect } from "react";
import * as Yup from "yup";
import CustomSelect from "@/components/common/dropdown/CustomSelect";
import CommonInputTextField from "@/components/common/inputTextField/CommonInputTextField";
import CommonModal from "@/components/common/modal/CommonModal";
import AddIcon from "@mui/icons-material/Add";
import { toast } from "react-toastify";
import CommonTextAreaField from "@/components/common/inputTextField/CommonTextAreaField";
import CommonButton from "@/components/common/buttons/CommonButton";
import { Trash } from "lucide-react";

const fieldTypeOptions = [
  { value: "Dropdown", label: "Dropdown" },
  { value: "Numeric", label: "Numeric" },
  { value: "Paragraph", label: "Paragraph" },
  { value: "Text", label: "Text" },
];

const createSchema = Yup.object().shape({
  title: Yup.string().required("Title is required."),
  field_type: Yup.string().required("Field type is required."),
  description: Yup.string().required("Description is required."),
});

const CreateCustomFieldForm = ({ formRef, handleClose, onSubmit, initialData, isEdit = false }) => {
  const [customOptions, setCustomOptions] = useState([]);
  const [newOptionText, setNewOptionText] = useState("");
  const [showAddOption, setShowAddOption] = useState(false);

  const getInitialValues = () => {
    if (isEdit && initialData) {
      return {
        title: initialData.title || "",
        field_type: initialData.field_type || "",
        description: initialData.description || "",
      };
    }
    return {
      title: "",
      field_type: "",
      description: "",
    };
  };

  // Initialize form with existing data when in edit mode
  useEffect(() => {
    if (isEdit && initialData) {
      // Set options if field type is Dropdown
      if (initialData.field_type === "Dropdown" && initialData.options) {
        setCustomOptions(initialData.options);
        setShowAddOption(true);
      }
    }
  }, [isEdit, initialData]);

  const handleSubmit = (values, { resetForm }) => {
    // Validate dropdown options
    if (values.field_type === "Dropdown" && customOptions.length === 0) {
      // toast.error("At least one option is required for Dropdown field type");
      return;
    }

    // const payload = {
    //   title: values.title,
    //   field_type: values.field_type,
    //   description: values.description,
    //   options: customOptions,
    // };

    const payload = isEdit 
    ? {
        title: values.title,
        description: values.description,
        options: customOptions,
      }
    : {
        title: values.title,
        field_type: values.field_type,
        description: values.description,
        options: customOptions,
      };

    console.log("Form submitted with payload:", payload);
    
    // Call the onSubmit prop if provided
    if (onSubmit) {
      onSubmit(payload);
    } else {
      // Default success handling
      toast.success(isEdit ? "Custom field updated successfully!" : "Custom field created successfully!");
      handleClose();
      resetForm();
      setCustomOptions([]);
      setNewOptionText("");
      setShowAddOption(false);
    }
  };

  const handleAddNewOption = () => {
    if (newOptionText.trim() === "") {
      toast.error("Please enter an option text");
      return;
    }

    // if (customOptions.includes(newOptionText.trim())) {
    //   toast.error("This option already exists");
    //   return;
    // }

    setCustomOptions(prev => [...prev, newOptionText.trim()]);
    setNewOptionText("");
  };

  const handleRemoveOption = (optionToRemove) => {
    setCustomOptions(prev => prev.filter(option => option !== optionToRemove));
  };

  return (
    <Formik
      initialValues={getInitialValues()}
      validationSchema={createSchema}
      innerRef={formRef}
      onSubmit={handleSubmit}
      enableReinitialize={true}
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
        <Form className="create-custom-field-form">
          {/* Title Field */}
          <div className="mb-3">
            <label className="form-label fw-bold required">
              Customised field title<span style={{color:'red'}}>*</span>
            </label>
            <CommonInputTextField
              name="title"
              type="text"
              placeholder="Enter customised field title"
              value={values.title}
              onChange={handleChange}
              onBlur={handleBlur}
              isInvalid={touched.title && errors.title}
              errorText={errors.title}
              required
            />
          </div>

          {/* Field Type Dropdown */}
          <div className="mb-3">
            <label className="form-label fw-bold required">
              Customised field type<span style={{color:'red'}}>*</span>
            </label>
            <CustomSelect
              name="field_type"
              value={fieldTypeOptions.find(
                (item) => item?.value === values.field_type
              )}
              onChange={(option) => {
                setFieldValue("field_type", option?.value || "");
                // Show "Add new Option" only when Dropdown is selected
                setShowAddOption(option?.value === "Dropdown");
                // Clear custom options when field type changes (only in create mode)
                if (!isEdit && option?.value !== "Dropdown") {
                  setCustomOptions([]);
                }
              }}
              options={fieldTypeOptions}
              placeholder="Select field type"
              error={touched.field_type && errors.field_type}
              errorText={errors.field_type}
              required
              isDisabled={isEdit} // Disable in edit mode
            />
            {isEdit && (
              <div className="text-muted small mt-1">
                Field type cannot be changed in edit mode
              </div>
            )}
          </div>

          {/* Options Section (Only shown when Dropdown is selected) */}
          {showAddOption && (
            <div className="mb-3">
              <label className="form-label fw-bold required">Options<span style={{color:'red'}}>*</span></label>
              
              {/* Display Added Options */}
              {customOptions.length > 0 && (
                <div className="mb-3">
                  {customOptions.map((option, index) => (
                    <div
                      key={index}
                      className="d-flex justify-content-between align-items-center py-2 px-3 mb-2 border rounded"
                      style={{ backgroundColor: "#f8f9fa" }}
                    >
                      <span>{option}</span>
                      <button
                        type="button"
                        className="btn btn-link text-danger p-0"
                        onClick={() => handleRemoveOption(option)}
                        style={{ textDecoration: "none" }}
                      >
                        <Trash/>
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Add New Option Input */}
              <div className="d-flex align-items-center gap-2">
                <CommonInputTextField
                  name="newOption"
                  type="text"
                  placeholder="Enter option"
                  value={newOptionText}
                  onChange={(e) => setNewOptionText(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddNewOption();
                    }
                  }}
                  isInvalid={customOptions.length === 0}
                />
                <div>
                <CommonButton
                  type="button"
                  onClick={handleAddNewOption}
                  style={{padding:'0.5rem'}}
                >
                  <AddIcon fontSize="small" />
                  Add new option
                </CommonButton>
                </div>
              </div>
              {/* Validation Error for Options */}
              {customOptions.length === 0 && (
                <div className="text-danger mb-2" style={{ fontSize: "0.875rem" }}>
                  At least one option is required for Dropdown field type
                </div>
              )}
            </div>
          )}

          {/* Description Field */}
          <div className="mb-3">
            <label className="form-label fw-bold">Description</label>
            <CommonTextAreaField
              name="description"
              type="textarea"
              placeholder="Add the field's purpose"
              value={values.description}
              onChange={handleChange}
              onBlur={handleBlur}
              isInvalid={touched.description && errors.description}
              errorText={errors.description}
              rows={3}
            />
          </div>

          {/* Hidden submit button for formRef access */}
          <button type="submit" style={{ display: "none" }}>
            Submit
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default CreateCustomFieldForm;