import { getStatusByValue } from "@/modules/issues/constant";
import moment from "moment";
 
const ViewDeletedIssue = ({ data }) => {
  const formattedData = [
    { key: "Region", value: data?.region },
    { key: "Account", value: data?.account },
    { key: "Project", value: data?.project },
    { key: "Title", value: data?.title },
    { key: "Description", value: data?.description },
    { key: "Assign To", value: data?.assignToLabels },
    { key: "Watchers", value: data?.watchersLabels },
    { key: "Start Date", value: moment(data?.startdate).format("DD/MM/YYYY") },
    { key: "Due Date", value: moment(data?.duedate).format("DD/MM/YYYY") },
    { key: "Issue Type", value: data?.issue_type },
    { key: "Status", value: getStatusByValue(data?.status) },
  ];
  return (
    <div className="col-12 view-deleted-issue">
      {formattedData?.map((item) => (
        <div className="d-flex mb-2">
          <div className="col-6">
            <label>{item?.key}</label>
          </div>
          <div className="col-6">
            <p>{item?.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
export default ViewDeletedIssue;