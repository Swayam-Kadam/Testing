import CustomSelect from "@/components/common/dropdown/CustomSelect";
import {
  getAllAccountByRegion,
  getAllProjectsByAccount,
  setAccountList,
  setProjectList,
} from "@/modules/dashboard/slice";
import { ISSUE_LEVEL_CHOICES } from "@/modules/issues/constant";
import { Formik, Form } from "formik";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import {
  addEscalation,
  updateEscalation,
  fetchEsclationLevels,
  fetchIssueCategoryAndType
} from "../slice";
import { TagInput } from "rsuite";
import "rsuite/dist/rsuite-no-reset.min.css";
import { toast } from "react-toastify";
import { useState, useRef, useEffect } from "react";
import CommonInputTextField from "@/components/common/inputTextField/CommonInputTextField";
import AddIcon from "@mui/icons-material/Add";
import CommonModal from "@/components/common/modal/CommonModal";
import IssueSetting from "./IssueSetting";
import IssueSettingModal from "./IssueSettingModal";

const escalationSchema = Yup.object().shape({
  region: Yup.string().required("Region is required."),
  account: Yup.string().required("Account is required."),
  project: Yup.string().required("Project is required."),
  issueLevel: Yup.string().required("Issue level is required."),
  issueCategory: Yup.string().required("Issue category is required."),
  issueType: Yup.string().required("Issue type is required."),
  toEmails: Yup.array()
    .of(
      Yup.string()
        .email("Invalid email format")
        .required("Email cannot be empty")
    ),
  ccEmails: Yup.array().of(Yup.string().email("Invalid email format")),
  primary_emails: Yup.array().of(Yup.string().email("Invalid email format")),
});



const AddEditEscalation_new = ({ escalationFormik, data, handleClose, isEdit = false }) => {
  const dispatch = useDispatch();
  const productFormRef = useRef();
  const issueSettingFormRef = useRef();
  const { regionList, accountList, projectList} = useSelector((state) => ({
    regionList: state?.dashboard?.regionList,
    accountList: state?.dashboard?.accountList,
    projectList: state?.dashboard?.projectList,
    specificescalation: state?.escalationLevel?.specificescalation,
  }));
  const [issueCategory, setIssueCategory] = useState([]);
  const [issueType, setIssueType] = useState([]);

  // State for managing modals and data
  const [issueSettingData, setIssueSettingData] = useState([]);
  const [issueSettingModal, setIssueSettingModal] = useState({
    isOpen: false,
    mode: 'add', // 'add' or 'edit'
    selectedIssue: null, // Store the issue being edited
  });

  const [escalationSettingModal, setEscalationSettingModal] = useState({
    isOpen: false,
  });

  // Initialize form values for edit mode
  
  // useEffect(() => {
  //   console.log(isEdit,data)
  //   if (isEdit && data) {
  //     // Set issue setting data from the escalation levels
  //     if (data.escalation_levels && data.escalation_levels.length > 0) {
  //       setIssueSettingData(data.escalation_levels);
  //       console.log(data.escalation_levels)
  //     }
  //     // If you need to pre-fill other form fields, you can do it here
  //     // You might need to dispatch actions to fetch related data based on the existing values
  //   }
  // }, [isEdit, data]);



// Initialize form values for edit mode
useEffect(() => {
  if (isEdit && data) {
    // Set issue setting data from the escalation levels
    if (data.escalation_levels && data.escalation_levels.length > 0) {
      setIssueSettingData(data.escalation_levels);
      console.log(data.escalation_levels);
    }

    // Fetch dropdown data based on existing values
    if (data.region) {
      dispatch(getAllAccountByRegion(data.region)).then(() => {
        // After accounts are loaded, fetch projects
        if (data.account) {
          dispatch(getAllProjectsByAccount(data.account_id)).then(() => {
            // After projects are loaded, fetch issue categories and types
            if (data.project) {
              dispatch(fetchIssueCategoryAndType(data.project_id)).then((res) => {
                let categoryData = res?.payload?.data;
                if (categoryData?.length > 0) {
                  const formattedCategories = categoryData?.map((item) => ({
                    ...item,
                    value: item?.id,
                    label: item?.title,
                    issuetype: item?.issuetype?.map((i) => ({
                      ...i,
                      value: i?.id,
                      label: i?.title,
                    })),
                  }));
                  
                  setIssueCategory(formattedCategories);
                  
                  // Set issueType options based on the selected issue category
                  if (data.issue_type) {
                    const selectedCategory = formattedCategories.find(
                      item => item.value === data.issue_type
                    );
                    if (selectedCategory) {
                      setIssueType(selectedCategory.issuetype || []);
                    }
                  }
                }
              });
            }
          });
        }
      });
    }
  }
}, [isEdit, data, dispatch]);




  // Handle editing an existing issue setting
  const handleEditIssueSetting = (issueData) => {
    setIssueSettingModal({
      isOpen: true,
      mode: 'edit',
      selectedIssue: issueData,
    });
  };
  

  const getInitialValues = () => {
    if (isEdit && data) {
      // Use the specific escalation data fetched from API
      return {
        region: data.region || null,
        account: data.account_id || null,
        project: data.project_id || null,
        issueLevel: data.issue_level || null,
        escalation_emails: data.escalation_emails ? data.escalation_emails.split(',') : [],
        cc_emails: data.cc_emails ? data.cc_emails.split(',') : [],
        primary_emails: data.primary_emails ? data.primary_emails.split(',') : [],
        issueCategory: data.issue_type || null,
        issueType: data.issue_subtype || null,
        escalate_after_hrs: data.escalate_after_hrs || null,
        next_level_after_hrs: data.next_level_after_hrs || null,
        escalation_level: data.escalation_level || "",
      };
       
    }
    
    return {
      region: null,
      account: null,
      project: null,
      issueLevel: null,
      escalation_emails: [],
      cc_emails: [],
      primary_emails: [],
      issueCategory: null,
      issueType: null,
      escalate_after_hrs: null,
      next_level_after_hrs: null,
      escalation_level: "",
    };
  };

// Handle adding a new issue setting

  const handleAddIssueSetting = (newIssueData) => {
    if (issueSettingModal.mode === 'edit' && issueSettingModal.selectedIssue) {
      // Update existing issue
      setIssueSettingData(prev => 
        prev.map(item => 
          item.id === issueSettingModal.selectedIssue.id 
            ? { 
                ...newIssueData,
                id: issueSettingModal.selectedIssue.id // Keep the original ID
              } 
            : item
        )
      );
    } else {
      // Add new issue
      const newIssue = {
        id: Date.now(), // Temporary ID
        escalation_level: newIssueData.escalation_level,
        escalate_after_hrs: newIssueData.escalate_after_hrs,
        next_level_after_hrs: newIssueData.next_level_after_hrs || "N/A",
        escalation_emails: newIssueData.escalation_emails?.join(", ") || "",
        cc_emails: newIssueData.cc_emails?.join(", ") || "",
      };
      
      setIssueSettingData(prev => [...prev, newIssue]);
    }
    
    // Close modal and reset
    setIssueSettingModal({
      isOpen: false,
      mode: 'add',
      selectedIssue: null,
    });
  };

  // Handle opening modal for adding new issue
  const handleOpenAddModal = () => {
    setIssueSettingModal({
      isOpen: true,
      mode: 'add',
      selectedIssue: null,
    });
  };

const handleSubmit = (values, { resetForm }) => {
    console.log("Form submitted with values:", values);
    console.log("Is edit mode:", isEdit);
    console.log("Data for edit:", data);
    let payload = {
      issue_type: values?.issueCategory,
      project: values?.project,
      issue_subtype: values?.issueType,
      issue_level: values?.issueLevel,
      // escalation_level: "1",
      // escalate_after_hrs: values?.escalate_after_hrs,
      // next_level_after_hrs: values?.next_level_after_hrs,
      // escalation_emails: values?.toEmails?.join(","),
      // cc_emails: values?.ccEmails?.join(","),
      is_active: true,
      escalation_levels: issueSettingData,
    };

    if (isEdit && data) {
      // Add ID for update
    
      payload.id = data.id;
      
      dispatch(updateEscalation(payload)).then((res) => {
        if (res?.payload?.status === 200 || res?.payload?.status === 201) {
          toast.success("Escalation updated successfully.");
          handleClose();
          dispatch(fetchEsclationLevels());
          setIssueSettingData([]);
        }
      });
    } else {
      dispatch(addEscalation(payload)).then((res) => {
        if (res?.payload?.status === 201 || res?.payload?.status === 200) {
          toast.success("New escalation created successfully.");
          handleClose();
          dispatch(fetchEsclationLevels());
          setIssueSettingData([]);
        }
      });
    }
  };


  return (
    <>
      <Formik
        initialValues={getInitialValues()}
        validationSchema={escalationSchema}
        innerRef={escalationFormik}
        onSubmit={handleSubmit}
        enableReinitialize={isEdit}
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
          <Form
            className="create-issue-form escalation-form"
            style={{ minHeight: "250px" }}
          >
            {/* Region Field */}
            <CustomSelect
              label="Region"
              name="region"
              value={regionList?.find((item) => item?.value === values?.region)}
              onChange={(option) => {
                if (option?.value) {
                  setFieldValue("region", option?.value);
                  dispatch(getAllAccountByRegion(option?.value));
                } else {
                  setFieldValue("region", null);
                }
                setFieldValue("account", null);
                dispatch(setAccountList([]));
                setFieldValue("project", null);
                dispatch(setProjectList([]));
              }}
              options={regionList}
              placeholder="Select region"
              error={touched.region && errors.region}
              errorText={errors?.region}
              required
            />

            {/* Account Field */}
            <CustomSelect
              label="Account"
              name="account"
              value={accountList?.find(
                (item) => item?.value === values?.account
              )}
              onChange={(option) => {
                if (option?.value) {
                  setFieldValue("account", option?.value);
                  dispatch(getAllProjectsByAccount(option?.value));
                } else {
                  setFieldValue("account", null);
                }
                setFieldValue("project", null);
                dispatch(setProjectList([]));
              }}
              options={accountList}
              placeholder="Select account"
              error={touched.account && errors.account}
              errorText={errors?.account}
              required
            />

            {/* Project Field */}
            <CustomSelect
              label="Project"
              name="project"
              value={projectList?.find(
                (item) => item?.value === values.project
              )}
              onChange={(option) => {
                if (option?.value) {
                  setFieldValue("project", option?.value);
                  dispatch(fetchIssueCategoryAndType(option?.value)).then(
                    (res) => {
                      let data = res?.payload?.data;
                      if (data?.length > 0) {
                        setIssueCategory(
                          data?.map((item) => ({
                            ...item,
                            value: item?.id,
                            label: item?.title,
                            issuetype: item?.issuetype?.map((i) => ({
                              ...i,
                              value: i?.id,
                              label: i?.title,
                            })),
                          }))
                        );
                      } else {
                        setIssueCategory([]);
                      }
                    }
                  );
                } else {
                  setFieldValue("project", null);
                }
              }}
              options={projectList}
              placeholder="Select project"
              error={touched.project && errors.project}
              errorText={errors?.project}
              required
            />

            {/* Issue Category Field */}
            <CustomSelect
              label="Issue Category"
              name="issueCategory"
              value={issueCategory?.find(
                (item) => item?.value === values.issueCategory
              )}
              onChange={(option) => {
                if (option?.value) {
                  setFieldValue("issueCategory", option?.value);
                  let issueTypeList = issueCategory?.find(
                    (item) => item?.value === option?.value
                  )?.issuetype;
                  setIssueType(issueTypeList);
                } else {
                  setFieldValue("issueCategory", null);
                  setIssueType([]);
                }
                setFieldValue("issueType", null);
              }}
              options={issueCategory}
              placeholder="Select issue category"
              error={touched.issueCategory && errors.issueCategory}
              errorText={errors?.issueCategory}
              required
            />

            {/* Issue Type Field */}
            <CustomSelect
              label="Issue Type"
              name="issueType"
              value={issueType?.find(
                (item) => item?.value === values.issueType
              )}
              onChange={(option) => {
                if (option?.value) {
                  setFieldValue("issueType", option?.value);
                } else {
                  setFieldValue("issueType", null);
                }
              }}
              options={issueType}
              placeholder="Select issue type"
              error={touched.issueType && errors.issueType}
              errorText={errors?.issueType}
              required
            />


            {/* Issue Level Field */}
            <CustomSelect
              label="Issue Level"
              name="issueLevel"
              value={ISSUE_LEVEL_CHOICES?.find(
                (item) => item?.value === values.issueLevel
              )}
              onChange={(option) => setFieldValue("issueLevel", option?.value)}
              options={ISSUE_LEVEL_CHOICES}
              placeholder="Select issue level"
              error={touched.issueLevel && errors.issueLevel}
              errorText={errors?.issueLevel}
              required
            />

            {/* Escalation Setting Section */}
            <div>
              <label className="form-label text-danger requiredText">
                Escalation Setting<span className="text-danger"> *</span>
              </label>
              <div style={{ cursor: "pointer" }}>
                <AddIcon
                  onClick={() => {
                    setEscalationSettingModal({
                      isOpen: true,
                    });
                  }}
                />
              </div>
            </div>

            {/* Show existing escalation settings in edit mode */}
            {/* {isEdit && issueSettingData.length > 0 && (
              <div className="mt-3">
                <h6>Existing Escalation Levels:</h6>
                <ul>
                  {issueSettingData.map((level, index) => (
                    <li key={index}>
                      Level {level.escalation_level}: Escalate after {level.escalate_after_hrs} hours
                    </li>
                  ))}
                </ul>
              </div>
            )} */}

            {/* Escalation Setting Modal - Shows the table */}
            {/* <CommonModal
              isOpen={escalationSettingModal?.isOpen}
              title={"Escalation Setting"}
              handleClose={() => {
                setEscalationSettingModal({
                  isOpen: false,
                });
              }}
              size={"xl"}
              scrollable
              isAdd={!isEdit}
              handleAdd={() => {
                setIssueSettingModal({
                  isOpen: true,
                });
              }}
              addBtnText="add new settings"
            >
              <IssueSetting 
                data={issueSettingData} 
              />
            </CommonModal> */}

            {/* Issue Setting Modal - The form to add new issue settings */}
            {/* <CommonModal
              isOpen={issueSettingModal?.isOpen}
              title={"Add Issue Setting"}
              handleClose={() => {
                setIssueSettingModal({
                  isOpen: false,
                });
              }}
              isAdd
              scrollable
              handleAdd={() => {
    if (issueSettingFormRef.current) {
      issueSettingFormRef.current.submitForm();
    }
  }}
              addBtnText="Add Issue Settings"
            >
              <IssueSettingModal
                ref={issueSettingFormRef}
                data={{
                selectedIssue: null, // You can pass selected issue for edit mode if needed
                }}
                onAddIssue={handleAddIssueSetting}
              />
            </CommonModal> */}

            {/* Escalation Setting Modal - Shows the table */}
            <CommonModal
              isOpen={escalationSettingModal?.isOpen}
              title={"Escalation Setting"}
              handleClose={() => {
                setEscalationSettingModal({
                  isOpen: false,
                });
              }}
              size={"xl"}
              scrollable
              isAdd // Only show add button in create mode
              handleAdd={handleOpenAddModal}
              addBtnText="Add New Setting"
            >
              <IssueSetting 
                data={issueSettingData} 
                onAddNew={handleOpenAddModal}
                onEditIssue={handleEditIssueSetting}
              />
            </CommonModal>

            {/* Issue Setting Modal - The form for add/edit */}
            <CommonModal
              isOpen={issueSettingModal?.isOpen}
              title={issueSettingModal.mode === 'edit' ? "Edit Issue Setting" : "Add Issue Setting"}
              handleClose={() => {
                setIssueSettingModal({
                  isOpen: false,
                  mode: 'add',
                  selectedIssue: null,
                });
              }}
              isAdd
              scrollable
              handleAdd={() => {
                if (issueSettingFormRef.current) {
                  issueSettingFormRef.current.submitForm();
                }
              }}
              addBtnText={issueSettingModal.mode === 'edit' ? "Update Setting" : "Add Setting"}
            >
              <IssueSettingModal
                ref={issueSettingFormRef}
                data={{
                  selectedIssue: issueSettingModal.selectedIssue,
                }}
                onAddIssue={handleAddIssueSetting}
              />
            </CommonModal>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default AddEditEscalation_new;