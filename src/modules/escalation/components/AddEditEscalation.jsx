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
  fetchEsclationLevels,
  fetchIssueCategoryAndType,
} from "../slice";
import { TagInput } from "rsuite";
import "rsuite/dist/rsuite-no-reset.min.css";
import { toast } from "react-toastify";
import { useState, useRef } from "react";
import CommonInputTextField from "@/components/common/inputTextField/CommonInputTextField";
import AddIcon from "@mui/icons-material/Add";
import CommonModal from "@/components/common/modal/CommonModal";
import IssueSetting from "./";
import IssueSettingModal from "./IssueSettingModal";

const escalationSchema = Yup.object().shape({
  region: Yup.string().required("Region is required."),
  account: Yup.string().required("Account is required."),
  project: Yup.string().required("Project is required."),
  issueLevel: Yup.string().required("Issue level is required."),
  issueCategory: Yup.string().required("Issue category is required."),
  issueType: Yup.string().required("Issue type is required."),
  // escalate_after_hrs: Yup.string().required("Escalate hour is required."),
  toEmails: Yup.array()
    .of(
      Yup.string()
        .email("Invalid email format")
        .required("Email cannot be empty")
    )
    // .min(1, "At least one email is required.")
    ,
  ccEmails: Yup.array().of(Yup.string().email("Invalid email format")),
  primary_emails: Yup.array().of(Yup.string().email("Invalid email format")),
});

const AddEditEscalation = ({ escalationFormik, data, handleClose }) => {
  const dispatch = useDispatch();
  const productFormRef = useRef();
  const { regionList, accountList, projectList } = useSelector((state) => ({
    regionList: state?.dashboard?.regionList,
    accountList: state?.dashboard?.accountList,
    projectList: state?.dashboard?.projectList,
  }));
  const [issueCategory, setIssueCategory] = useState([]);
  const [issueType, setIssueType] = useState([]);

  // State for managing modals and data
  const [issueSettingData, setIssueSettingData] = useState([]);
  const [issueSettingModal, setIssueSettingModal] = useState({
    isOpen: false,
  });

  const [escalationSettingModal, setEscalationSettingModal] = useState({
    isOpen: false,
  });

  

  const handleAddIssueSetting = (newIssueData) => {
    const newIssue = {
      id: Date.now(), // Temporary ID
      escalation_level: newIssueData.escalation_level,
      escalate_after_hrs: newIssueData.escalate_after_hrs,
      next_level_after_hrs: newIssueData.next_level_after_hrs || "N/A",
      escalation_emails: newIssueData.toEmails?.join(", ") || "",
      cc_emails: newIssueData.ccEmails?.join(", ") || "",
      // primary_emails: newIssueData.primary_emails?.join(", ") || "",
    };
    
    setIssueSettingData(prev => [...prev, newIssue]);
    setIssueSettingModal({ isOpen: false });
    
    // Reset the form fields
    if (escalationFormik.current) {
      escalationFormik.current.setFieldValue("escalation_level", "");
      escalationFormik.current.setFieldValue("escalate_after_hrs", "");
      escalationFormik.current.setFieldValue("next_level_after_hrs", "");
      escalationFormik.current.setFieldValue("toEmails", []);
      escalationFormik.current.setFieldValue("ccEmails", []);
      // escalationFormik.current.setFieldValue("primary_emails", []);
    }
  };

  return (
    <>
      <Formik
        initialValues={{
          region: null,
          account: null,
          project: null,
          issueLevel: null, 
          toEmails: [],
          ccEmails: [],
          // primary_emails: [],
          issueCategory: null,
          issueType: null,
          escalate_after_hrs: null,
          
          escalation_level: "",
        }}
        validationSchema={escalationSchema}
        innerRef={escalationFormik}
        onSubmit={(values, { resetForm }) => {
          // Include issue setting data in payload
          let payload = {
            issue_type: values?.issueCategory,
            project: values?.project,
            issue_subtype: values?.issueType,
            issue_level: values?.issueLevel,
            escalation_level: "1",
            escalate_after_hrs: values?.escalate_after_hrs,
            next_level_after_hrs:values?.next_level_after_hrs,
            
            // primary_emails: values?.primary_emails?.join(","),
            escalation_emails: values?.toEmails?.join(","),
            cc_emails: values?.ccEmails?.join(","),
            is_active: true,
            escalation_levels: issueSettingData, // Add the issue settings data
          };
          
          dispatch(addEscalation(payload)).then((res) => {
            if (res?.payload?.status === 201 || res?.payload?.status === 200) {
              toast.success("New escalation created successfully.");
              handleClose();
              dispatch(fetchEsclationLevels());
              setIssueSettingData([]); // Reset issue settings after successful submission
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
          <Form
            className="create-issue-form escalation-form"
            style={{ minHeight: "250px" }}
          >
            {/* Existing form fields (region, account, project, etc.) */}
            <CustomSelect
             label="Region"
              name="Region"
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
              isAdd
              handleAdd={() => {
                setIssueSettingModal({
                  isOpen: true,
                });
              }}
            >
              <IssueSetting 
                data={issueSettingData} 
                onAddNew={() => setIssueSettingModal({ isOpen: true })}
              />
            </CommonModal>

            {/* Issue Setting Modal - The form to add new issue settings */}
            <CommonModal
              isOpen={issueSettingModal?.isOpen}
              title={"Add Issue Setting"}
              handleClose={() => {
                setIssueSettingModal({
                  isOpen: false,
                });
              }}
              scrollable
            >
              <IssueSettingModal
                values={values}
                errors={errors}
                touched={touched}
                handleChange={handleChange}
                handleBlur={handleBlur}
                setFieldValue={setFieldValue}
                onAddIssue={handleAddIssueSetting}
              />
            </CommonModal>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default AddEditEscalation;