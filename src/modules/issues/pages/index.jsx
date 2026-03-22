import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import CommonButton from "@/components/common/buttons/CommonButton";
import CommonDatePicker from "@/components/common/datePicker/CommonDatePicker";
import CustomSelect from "@/components/common/dropdown/CustomSelect";
import ImageVideoDropzone from "@/components/common/dropzone/ImageVideoDropzone";
import CommonInputTextField from "@/components/common/inputTextField/CommonInputTextField";
import CommonTextAreaField from "@/components/common/inputTextField/CommonTextAreaField";
import CommonModal from "@/components/common/modal/CommonModal";
import CommonTable from "@/components/common/dataTable/CommonTable";
import { useDispatch, useSelector } from "react-redux";
import { deleteIssues, fetchIssues } from "../slice";
import moment from "moment/moment";
import { getStatusByValue, statusOptions } from "../constant";
import PageLoader from "@/components/common/loaders/PageLoader";
import { PlusIcon } from "@/constants/images";
import CommonDateRangePicker from "@/components/common/datePicker/CommonDateRangePicker";
import CommonAutocomplete from "@/components/common/dropdown/CommonAutocomplete";
import ViewDeletedIssue from "@/modules/deletedIssue/component/ViewDeletedIssue";
import { ArrowUpNarrowWide, Eye, Trash } from "lucide-react";
import CustomSweetAlert from "@/components/common/confirmationPopUp/CustomSweetAlert";
import { toast } from "react-toastify";
import { useDebounce } from "@/utils";
import IssuesChartContainer from "../components/IssuesChartContainer";
import { Tooltip } from "@mui/material";
import AddEditEscalation from "../components/AddEditEscalation";
import UploadPhotoForm from "../components/UploadPhotoForm";
import ViewCustomField from "../components/ViewCustomField";

// ✅ Yup schema
const IssueSchema = Yup.object().shape({
  title: Yup.string().required("Title is required."),
  region: Yup.string().required("Region is required."),
  account: Yup.string().required("Account is required."),
  project: Yup.string().required("Project is required."),
});

const Issues = () => {
  const dispatch = useDispatch();
  const formikRef = useRef();
  const escalatorFormik = useRef();
   const photoFormikRef = useRef(); // Add this line
  const {
    issuesList,
    issuesListLoading,
    regionListLoading,
    regionList,
    region,
    accountListLoading,
    accountList,
    account,
    projectListLoading,
    projectList,
    project,
  } = useSelector((state) => ({
    issuesList: state?.issues?.issuesList,
    issuesListLoading: state?.issues?.issuesListLoading,
    // Region
    regionListLoading: state?.dashboard?.regionListLoading,
    regionList: state?.dashboard?.regionList,
    region: state?.dashboard?.region,
    // Account
    accountListLoading: state?.dashboard?.accountListLoading,
    accountList: state?.dashboard?.accountList,
    account: state?.dashboard?.account,
    // Project
    projectListLoading: state?.dashboard?.projectListLoading,
    projectList: state?.dashboard?.projectList,
    project: state?.dashboard?.project,
  }));
  const [dateRange, setDateRange] = useState([null, null]);
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    status: null,
  });
  const [filteredData, setFilteredData] = useState([]);
  const [modal, setModal] = useState({ open: false, type: null, data: null });
  const [photoModal, setPhotoModal] = useState({ open: false, data: null, photoType: null });
  const [selectedRow, setSelectedRow] = useState(null);







  const debounce = useDebounce(filters?.endDate, 500);
  const handleFetchData = () => {
    let payload = {
      region: region,
      account_id: account,
      project_id: project,
    };

    if (debounce) {
      payload.start_date = filters?.startDate;
      payload.end_date = debounce;
    } else {
      payload.start_date = null;
      payload.end_date = null;
    }
    dispatch(fetchIssues(payload));
  };
  useEffect(() => {
    handleFetchData();
  }, [region, account, project, debounce]);

  const handleFilter = (data = issuesList) => {
    if (filters?.status) {
      data = data?.filter((item) => item?.status === filters?.status);
    }
    return data;
  };

  useEffect(() => {
    let data = handleFilter(issuesList);
    setFilteredData(data);
  }, [issuesList]);

  useEffect(() => {
    if (filters?.status) {
      let data = handleFilter();
      setFilteredData(data);
    } else {
      setFilteredData(issuesList);
    }
  }, [filters?.status]);

  const columns = [
    {
      field: "select",
      headerName: "Select",
      width: 100,
      renderCell: (params) => {
        return (
          <div>
            <input
              type="checkbox"
              checked={selectedRow?.id === params.row.id}
              onChange={(e) => {
                if (e.target.checked) {
                  setSelectedRow(params.row);
                  setPhotoModal({
                    open: true,
                    data: params.row,
                    photoType: "compliance"
                  });
                } else {
                  setSelectedRow(null);
                }
              }}
              style={{
                width: "18px",
                height: "18px",
                cursor: "pointer"
              }}
            />
          </div>
        );
      },
    },
    { field: "display_id", headerName: "ID", width: 200 },
    { field: "region", headerName: "Region", width: 200 },
    { field: "account", headerName: "Account", width: 200 },
    { field: "project", headerName: "Project", width: 200 },
    {
      field: "title",
      headerName: "Title",
      width: 200,
    },
    { field: "description", headerName: "Description", width: 200 },
    {
      field: "assignToLabels",
      headerName: "Assign To",
      width: 200,
    },
    {
      field: "watchersLabels",
      headerName: "Watchers",
      width: 200,
    },
    {
      field: "startdate",
      headerName: "Start Date",
      width: 200,
      renderCell: (params) => {
        return (
          <div>
            {params?.value ? moment(params?.value).format("DD/MM/YYYY") : ""}
          </div>
        );
      },
    },
    {
      field: "duedate",
      headerName: "Due Date",
      width: 200,
      renderCell: (params) => {
        return (
          <div>
            {params?.value ? moment(params?.value).format("DD/MM/YYYY") : ""}
          </div>
        );
      },
    },
    { field: "issue_type", headerName: "Issue Type", width: 200 },
    { field: "root_cause", headerName: "Root Cause", width: 200 },
    {
      field: "statusLabel",
      headerName: "Status",
      width: 200,
    },
    {
      field: "issueLevel",
      headerName: "Issue Level",
      width: 200,
    },
    {
      field: "escalationLevel",
      headerName: "Escalation Level",
      width: 200,
    },
    {
      field: "customfields",
      headerName: "Custom Fields",
      width: 130,
      renderCell: (params) => {
        return (
          <Tooltip title="View Custom Field" placement="top">
              <Eye
                onClick={() => {
                  setModal({
                    data: params?.row,
                    open: true,
                    type: 4,
                  });
                }}
                style={{ cursor: "pointer", marginRight: "10px" }}
              />
            </Tooltip>
        )}
    },
    {
      field: "escalationLevel-1",
      headerName: "Compliance Photo",
      width: 200,
    },
    {
      field: "escalationLevel-2",
      headerName: "Non-Compliance Photo",
      width: 200,
    },
    {
      field: "action",
      headerName: "Action",
      width: 200,
      renderCell: (params) => {
        return (
          <div>
            <Tooltip title="View Issue" placement="top">
              <Eye
                onClick={() => {
                  setModal({
                    data: params?.row,
                    open: true,
                    type: 2,
                  });
                }}
                style={{ cursor: "pointer", marginRight: "10px" }}
              />
            </Tooltip>
            <Tooltip title="Delete Issue" placement="top">
              <Trash
                style={{ cursor: "pointer", marginRight: "10px" }}
                onClick={() => {
                  CustomSweetAlert(
                    "Delete",
                    "Are you sure you would like to delete this?",
                    "Error",
                    true,
                    "Confirm",
                    "Cancel",
                    (result) => {
                      if (result.isConfirmed) {
                        dispatch(deleteIssues(params?.row?.id)).then((res) => {
                          if (res?.payload?.status === 200) {
                            toast.success("Issue deleted successfully.");
                            dispatch(
                              fetchIssues({
                                region: region,
                                account_id: account,
                                project_id: project,
                              })
                            );
                          }
                        });
                      }
                    }
                  );
                }}
              />
            </Tooltip>
            <Tooltip title="Escalate Issue" placement="top">
              <ArrowUpNarrowWide
                style={{ cursor: "pointer" }}
                onClick={() => {
                  setModal({
                    data: params?.row,
                    open: true,
                    type: 3,
                  });
                }}
              />
            </Tooltip>
          </div>
        );
      },
    },
  ];

  const handleChange = (newValue) => {
    const [start, end] = newValue;
    setFilters((prev) => ({
      ...prev,
      startDate: start?.format("YYYY-MM-DD") || null,
      endDate: end ? end.format("YYYY-MM-DD") : "",
    }));
    setDateRange(newValue);
  };

  // Chart Status
  const [legendData, setLegendData] = useState({
    status: "",
    rootCause: "",
    issueLevel: "",
    issueEscalation: "",
    responsiblePerson: "",
  });

  const handleStatusLegend = (data) => {
    let allData;
    const isSameColor = legendData?.status === data;
    if (isSameColor) {
      allData = handleFilter(issuesList);
    } else {
      allData = filteredData;
    }
    setLegendData((prev) => ({
      ...prev,
      status: isSameColor ? "" : data,
    }));
    const updatedData = isSameColor
      ? allData
      : allData?.filter((item) =>
          data !== "Unknown" ? item?.statusLabel === data : !item?.statusLabel
        );
    setFilteredData(updatedData);
  };
  const handleRootCauseLegend = (data) => {
    let allData;
    const isSameColor = legendData?.rootCause === data;
    if (isSameColor) {
      allData = handleFilter(issuesList);
    } else {
      allData = filteredData;
    }
    setLegendData((prev) => ({
      ...prev,
      rootCause: isSameColor ? "" : data,
    }));
    const updatedData = isSameColor
      ? allData
      : allData?.filter((item) =>
          data !== "Unknown" ? item?.root_cause === data : !item?.root_cause
        );
    setFilteredData(updatedData);
  };
  const handleIssueLevelLegend = (data) => {
    let allData;
    const isSameColor = legendData?.issueLevel === data;
    if (isSameColor) {
      allData = handleFilter(issuesList);
    } else {
      allData = filteredData;
    }
    setLegendData((prev) => ({
      ...prev,
      issueLevel: isSameColor ? "" : data,
    }));
    const updatedData = isSameColor
      ? allData
      : allData?.filter((item) =>
          data !== "Unknown" ? item?.issueLevel === data : !item?.issueLevel
        );
    setFilteredData(updatedData);
  };
  const handleIssueEscalationLegend = (data) => {
    let allData;
    const isSameColor = legendData?.issueEscalation === data;
    if (isSameColor) {
      allData = handleFilter(issuesList);
    } else {
      allData = filteredData;
    }
    setLegendData((prev) => ({
      ...prev,
      issueEscalation: isSameColor ? "" : data,
    }));
    const updatedData = isSameColor
      ? allData
      : allData?.filter((item) =>
          data !== "Unknown"
            ? item?.escalationLevel === data
            : !item?.escalationLevel
        );
    setFilteredData(updatedData);
  };
  const handleResponsiblePersonLegend = (data) => {
    let allData;
    const isSameColor = legendData?.responsiblePerson === data;
    if (isSameColor) {
      allData = handleFilter(issuesList);
    } else {
      allData = filteredData;
    }
    setLegendData((prev) => ({
      ...prev,
      responsiblePerson: isSameColor ? "" : data,
    }));
    const updatedData = isSameColor
      ? allData
      : allData?.filter((item) =>
          data !== "Unknown"
            ? item?.assign_to?.includes(data)
            : item?.assign_to?.length === 0
        );
    setFilteredData(updatedData);
  };
  return (
    <div className="issues-container">
      <div className="header-title">
        <h3>Manage Issue</h3>
      </div>
      <div className=" mb-3 issue-header">
        <CommonDateRangePicker
          value={dateRange}
          onChange={handleChange}
          width="180px"
          placeholderStart="Start date"
          placeholderEnd="End date"
          disabled={issuesListLoading}
        />
        <CommonAutocomplete
          onChange={(event, newValue) => {
            if (newValue?.value) {
              setFilters((pre) => ({
                ...pre,
                status: newValue?.value,
              }));
            } else {
              setFilters((pre) => ({
                ...pre,
                status: null,
              }));
            }
          }}
          options={statusOptions}
          label="Select a Status"
          loading={issuesListLoading}
          value={
            statusOptions?.find((item) => item?.value === filters?.status) ||
            null
          }
        />
        <CommonButton
          className="create-isssue-btn"
          onClick={() => setModal({ open: true, type: 1, data: null })}
        >
          <img
            src={PlusIcon}
            style={{ height: "19px", width: "19px", marginRight: "5px" }}
          />
          Create Issue
        </CommonButton>
      </div>
      <div className="issues-chart-container">
        <IssuesChartContainer
          filteredData={filteredData}
          handleStatusLegend={handleStatusLegend}
          handleRootCauseLegend={handleRootCauseLegend}
          handleIssueLevelLegend={handleIssueLevelLegend}
          handleIssueEscalationLegend={handleIssueEscalationLegend}
          handleResponsiblePersonLegend={handleResponsiblePersonLegend}
          legendData={legendData}
        />
      </div>
      <div className="issues-table-container">
        {issuesListLoading ? (
          <PageLoader loadingState />
        ) : (
          <CommonTable
            rows={filteredData}
            columns={columns}
            getRowId={(row) => row?.id}
            toolbar
            disableMultiple={true}
            moduleName={"Issues"}
          />

        )}
      </div>

      {/* Photo Modal */}

      <CommonModal
        isOpen={photoModal?.open}
        handleClose={() => {
          setPhotoModal({ open: false, data: null, photoType: null });
          setSelectedRow(null);
        }}
        title="Upload Image"
        maxWidth={500}
        isAdd
        handleAdd={() => {
          // This will be handled by Formik's submit
          photoFormikRef.current?.handleSubmit();
        }}
        addBtnText="Upload Photos"
      >
        <UploadPhotoForm
          formikRef={photoFormikRef}
          issueData={photoModal?.data}
          onSubmit={(values, { resetForm }) => {
            console.log("Photo Form Data:", values);
            console.log("For Issue:", photoModal?.data);
            
            // Handle photo upload logic here
            // You can dispatch an action or make API call
            
            resetForm();
            setPhotoModal({ open: false, data: null, photoType: null });
            setSelectedRow(null);
            toast.success("Photos uploaded successfully!");
          }}
        />
      </CommonModal>

      {/* Form */}
      <CommonModal
        isOpen={modal?.open}
        handleClose={() => setModal({ open: false, type: null, data: null })}
        title={
          modal?.type === 1
            ? "Create Issue"
            : modal?.type === 2
            ? "View Issue"
            : modal?.type === 3
            ? "Escalate Issue"
            : modal?.type === 4
            ? "View Custom Fields"
            : ""
        }
        maxWidth={600}
        scrollable
        isAdd = {modal?.type === 1 || modal?.type === 3}
        handleAdd={() =>
          modal?.type === 3
            ? escalatorFormik.current?.handleSubmit()
            : formikRef.current?.handleSubmit()
        }
        addBtnText={modal?.type === 3 ? "Set" : "Create"}
      >
        {modal?.type === 1 ? (
          <Formik
            initialValues={{
              region: region,
              account: account,
              project: project,
              template: "",
              title: "",
              status: "",
              description: "",
              assignedTo: "",
              watchers: "",
              location: "",
              locationDetails: "",
              dueDate: "",
              startDate: "",
              placement: "",
              rootCause: "",
              files: [],
            }}
            validationSchema={IssueSchema}
            innerRef={formikRef}
            onSubmit={(values, { resetForm }) => {
              console.log("Form Data:", values);
              resetForm();
              setModal({ open: false, type: null, data: null });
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
              <Form className="create-issue-form">
                {console.log(values?.region, regionList)}
                <CustomSelect
                  label="Region"
                  name="region"
                  value={regionList?.find(
                    (item) => item?.value === values?.region
                  )}
                  onChange={(option) => setFieldValue("region", option?.value)}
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
                  onChange={(option) => setFieldValue("account", option?.value)}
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
                  onChange={(option) => setFieldValue("project", option?.value)}
                  options={projectList}
                  placeholder="Select project"
                  error={touched.project && errors.project}
                  errorText={errors?.project}
                  required
                />
                <CustomSelect
                  label="Template"
                  name="template"
                  value={values.template}
                  onChange={(option) =>
                    setFieldValue("template", option?.value)
                  }
                  options={[]}
                  placeholder="Select template"
                  error={touched.template && errors.template}
                />

                <CommonInputTextField
                  labelName="Title"
                  id="title"
                  name="title"
                  value={values.title}
                  mainDiv="form-group mb-3"
                  placeHolder="Enter title"
                  isInvalid={touched.title && !!errors.title}
                  errorText={errors.title}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />

                <CustomSelect
                  label="Status"
                  name="status"
                  value={values.status}
                  onChange={(option) => setFieldValue("status", option?.value)}
                  options={[]}
                  placeholder="Select status"
                  error={touched.status && errors.status}
                />

                <CommonTextAreaField
                  labelName="Description"
                  id="description"
                  mainDiv="form-group mb-3"
                  name="description"
                  value={values.description}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeHolder="Enter description"
                />

                <CustomSelect
                  label="Assigned To"
                  name="assignedTo"
                  value={values.assignedTo}
                  onChange={(option) =>
                    setFieldValue("assignedTo", option?.value)
                  }
                  options={[]}
                  placeholder="Select assigned to"
                />

                <CustomSelect
                  label="Watchers"
                  name="watchers"
                  value={values.watchers}
                  onChange={(option) =>
                    setFieldValue("watchers", option?.value)
                  }
                  options={[]}
                  placeholder="Select watchers"
                />

                <CommonDatePicker
                  label="Due Date"
                  name="dueDate"
                  value={values.dueDate}
                  onChange={(date) => setFieldValue("dueDate", date)}
                  error={touched.dueDate && errors.dueDate}
                />

                <CommonDatePicker
                  label="Start Date"
                  name="startDate"
                  value={values.startDate}
                  onChange={(date) => setFieldValue("startDate", date)}
                />

                <CustomSelect
                  label="Placement"
                  name="placement"
                  value={values.placement}
                  onChange={(option) =>
                    setFieldValue("placement", option?.value)
                  }
                  options={[]}
                  placeholder="Select placement"
                />

                <CustomSelect
                  label="Root cause"
                  name="rootCause"
                  value={values.rootCause}
                  onChange={(option) =>
                    setFieldValue("rootCause", option?.value)
                  }
                  options={[]}
                  placeholder="Select root cause"
                />

                <ImageVideoDropzone
                  value={values.files}
                  onChange={(files) => setFieldValue("files", files)}
                  label="Attachments"
                />
              </Form>
            )}
          </Formik>
        ) : modal?.type === 2 ? (
          <ViewDeletedIssue data={modal?.data} />
        ) : modal?.type === 3 ? (
          <AddEditEscalation
            escalatorFormik={escalatorFormik}
            data={modal?.data}
            handleClose={() => {
              setModal({
                data: null,
                open: false,
                type: null,
              });
              handleFetchData();
            }}
          />
        ) : modal?.type === 4 ? (
          <ViewCustomField data={modal?.data} />
        ) :(
            <></>
        )}
      </CommonModal>


        
    </div>
  );
};

export default Issues;

