import CommonTable from "@/components/common/dataTable/CommonTable";
import { Tooltip } from "@mui/material";

const EscalationDetailModal = ({
  data = [],
  moduleName = "",
}) => {
  const columns = [
    {
      field: "escalation_level",
      headerName: "Level",
      width: 120,
      renderCell: (params) => (
        <Tooltip title={params.value || ""}>
          <span className="table-cell-truncate">{params.value || "-"}</span>
        </Tooltip>
      ),
    },
    {
      field: "escalate_after_hrs",
      headerName: "Escalate After Hour",
      width: 180,
      renderCell: (params) => (
        <Tooltip title={params.value || ""}>
          <span className="table-cell-truncate">{params.value || "-"}</span>
        </Tooltip>
      ),
    },
    {
      field: "next_level_after_hrs",
      headerName: "Next Level After Hour",
      width: 180,
      renderCell: (params) => (
        <Tooltip title={params.value || ""}>
          <span className="table-cell-truncate">{params.value || "-"}</span>
        </Tooltip>
      ),
    },
    {
      field: "escalation_emails",
      headerName: "Escalation Emails",
      width: 250,
      renderCell: (params) => (
        <Tooltip title={params.value || ""}>
          <span className="table-cell-truncate">{params.value || "-"}</span>
        </Tooltip>
      ),
    },
    {
      field: "cc_emails",
      headerName: "CC Emails",
      width: 250,
      renderCell: (params) => (
        <Tooltip title={params.value || ""}>
          <span className="table-cell-truncate">{params.value || "-"}</span>
        </Tooltip>
      ),
    },
  ];

  // Add serial numbers to data
  const rowsWithSerial = data.map((item, index) => ({
    ...item,
    id: index + 1, // Add unique id for each row
  }));

  console.log("data:-",data)

  return (
    <div className="escalation-detail-modal">
      <CommonTable
        rows={rowsWithSerial}
        columns={columns}
        getRowId={(row) => row?.id}
        toolbar
        moduleName={moduleName}
      />
    </div>
  );
};

export default EscalationDetailModal;