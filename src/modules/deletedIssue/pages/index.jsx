import CommonTable from "@/components/common/dataTable/CommonTable";
import CommonDateRangePicker from "@/components/common/datePicker/CommonDateRangePicker";
import PageLoader from "@/components/common/loaders/PageLoader";
import { getStatusByValue, statusOptions } from "@/modules/issues/constant";
import {
  fetchDeletedIssues,
  permanentDeleteIssues,
} from "@/modules/issues/slice";
import moment from "moment";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Eye, Trash } from "lucide-react";
import CommonModal from "@/components/common/modal/CommonModal";
import ViewDeletedIssue from "../component/ViewDeletedIssue";
import CustomSweetAlert from "@/components/common/confirmationPopUp/CustomSweetAlert";
import CommonAutocomplete from "@/components/common/dropdown/CommonAutocomplete";
import { useDebounce } from "@/utils";
import { toast } from "react-toastify";
import IssuesChartContainer from "@/modules/issues/components/IssuesChartContainer";

const DeletedIssues = () => {
  const dispatch = useDispatch();
  const {
    deletedIssueList,
    deletedIssueListLoading,
    account,
    project,
    region,
  } = useSelector((state) => ({
    deletedIssueList: state?.issues?.deletedIssueList,
    deletedIssueListLoading: state?.issues?.deletedIssueListLoading,
    region: state?.dashboard?.region,
    account: state?.dashboard?.account,
    project: state?.dashboard?.project,
  }));
  const [dateRange, setDateRange] = useState([null, null]);
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    status: null,
  });
  const [filteredData, setFilteredData] = useState([]);
  const [modal, setModal] = useState({
    isOpen: false,
    data: null,
  });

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
    dispatch(fetchDeletedIssues(payload));
  };
  useEffect(() => {
    handleFetchData();
  }, [region, account, project, debounce]);

  const handleFilter = (data = deletedIssueList) => {
    if (filters?.status) {
      data = data?.filter((item) => item?.status === filters?.status);
    }
    return data;
  };

  useEffect(() => {
    let data = handleFilter(deletedIssueList);
    setFilteredData(data);
  }, [deletedIssueList]);

  useEffect(() => {
    if (filters?.status) {
      let data = handleFilter();
      setFilteredData(data);
    } else {
      setFilteredData(deletedIssueList);
    }
  }, [filters?.status]);

  const columns = [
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
      field: "action",
      headerName: "Action",
      width: 200,
      renderCell: (params) => {
        return (
          <div className="">
            <Eye
              onClick={() => {
                
                setModal({
                  data: params?.row,
                  isOpen: true,
                });
              }}
              style={{ cursor: "pointer", marginRight: "10px" }}
            />
            <Trash
              style={{ cursor: "pointer" }}
              onClick={() => {
                CustomSweetAlert(
                  "Permanent Delete",
                  "Are you sure you would like to delete this issue permanently?",
                  "Error",
                  true,
                  "Confirm",
                  "Cancel",
                  (result) => {
                    if (result.isConfirmed) {
                      dispatch(permanentDeleteIssues(params?.row?.id)).then(
                        (res) => {
                          if (res?.payload?.status === 200) {
                            toast.success(
                              "Issue deleted permanently successfully."
                            );
                            handleFetchData();
                          }
                        }
                      );
                    }
                  }
                );
              }}
            />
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
      allData = handleFilter(deletedIssueList);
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
      allData = handleFilter(deletedIssueList);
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
      allData = handleFilter(deletedIssueList);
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
        <h3>Manage Deleted Issue</h3>
      </div>
      <div className="d-flex justify-content-end mb-3 issue-header">
        <CommonDateRangePicker
          value={dateRange}
          onChange={handleChange}
          width="180px"
          placeholderStart="Start date"
          placeholderEnd="End date"
          disabled={deletedIssueListLoading}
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
          loading={deletedIssueListLoading}
          value={
            statusOptions?.find((item) => item?.value === filters?.status) ||
            null
          }
        />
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
        {deletedIssueListLoading ? (
          <PageLoader loadingState />
        ) : (
          <CommonTable
            rows={filteredData}
            columns={columns}
            getRowId={(row) => row?.id}
            toolbar
            moduleName={"Deleted Issues"}
          />
        )}
      </div>
      <CommonModal
        isOpen={modal?.isOpen}
        title={"Deleted Issue"}
        handleClose={() => {
          setModal({
            data: null,
            isOpen: false,
          });
        }}
      >
        <ViewDeletedIssue data={modal?.data} type="deleteIssue" />
      </CommonModal>
    </div>
  );
};
export default DeletedIssues;
