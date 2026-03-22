import CommonButton from "@/components/common/buttons/CommonButton";
import CommonTable from "@/components/common/dataTable/CommonTable";
import { PlusIcon } from "@/constants/images";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEsclationLevels,fetchSpecificEsclationLevels } from "../slice";
import CommonModal from "@/components/common/modal/CommonModal";
import AddEditEscalation_new from "../components/AddEditEscalation_new";
import { Eye } from "lucide-react";
import EscalationDetailModal from "../components/EscalationDetailModal";
import { useDebounce } from "@/utils"; // Add this import

const Escalation = () => {
  const dispatch = useDispatch();
  const escalationFormik = useRef();
  const { escalationList,
      escalationListLoading,
      specificescalation,
      region,
      account,
      project } = useSelector((state) => ({
    escalationListLoading: state?.escalationLevel?.escalationListLoading,
    escalationList: state?.escalationLevel?.escalationList,
    specificescalation: state?.escalationLevel?.specificescalation,
    // Add filter states (same structure as Issues)
    region: state?.dashboard?.region,
    account: state?.dashboard?.account,
    project: state?.dashboard?.project,
  }));
  const [modal, setModal] = useState({
    open: false,
    type: null, // 1 for create, 2 for edit
    data: null,
  });
  
  const [detailModal, setDetailModal] = useState({
    open: false,
    data: null,
  });


   // Add debounce for better performance (optional)
  const debouncedAccount = useDebounce(account, 300);
  const debouncedProject = useDebounce(project, 300);



  // useEffect(() => {
  //   dispatch(fetchEsclationLevels());
  // }, []);


   // Fetch data when filters change
  useEffect(() => {
    handleFetchEscalationData();
  }, [region, debouncedAccount, debouncedProject]);

  const handleFetchEscalationData = () => {
    let payload = {
      region: region,
      account_id: account,
      project_id: project,
    };

    dispatch(fetchEsclationLevels(payload))
  };


  
  const columns = [
    { field: "region", headerName: "Region", width: 150 },  
    { 
      field: "account",
      headerName: "Account",
      width: 250,
      renderCell: (params) => {  
        return (
          <div
            onClick={async() => {
              // Fetch specific escalation data first
              await dispatch(fetchSpecificEsclationLevels(params?.row?.id))
              // Open edit modal with row data
              setModal({
                open: true,
                type: 2, // Edit mode
                data: params?.row,
              });
            }}
            style={{ 
              cursor: "pointer", 
            }}
          >
            {params.value}
          </div>
        );
      }
    },
    { field: "project", headerName: "Project", width: 250 },
    { field: "issue_type_name", headerName: "Issue Category", width: 250 },
    { field: "issue_subtype_name", headerName: "Issue Type", width: 250 },
    { field: "issue_level", headerName: "Issue Level", width: 250 },
    { 
      field: "escalation_level", 
      headerName: "Escalate Level", 
      width: 250,
      renderCell: (params) => {  
        return (
          <div>
            <Eye
              onClick={() => {
                setDetailModal({
                  open: true,
                  data: params?.row,
                });
              }}
              style={{ cursor: "pointer", marginRight: "10px" }}
            />
          </div>
        );
      }
    },
  ];

  const getModalTitle = () => {
    if (modal?.type === 1) return "Create Escalation";
    if (modal?.type === 2) return "Edit Escalation";
    return "Escalation";
  };

  return (
    <div className="issues-container">
      <div className="header-title">
        <h3>Manage Escalation</h3>
      </div>
      <div className="d-flex justify-content-end mb-3 issue-header">
        <CommonButton
          className="create-isssue-btn"
          onClick={() => setModal({ open: true, type: 1, data: null })}
        >
          <img
            src={PlusIcon}
            style={{ height: "19px", width: "19px", marginRight: "5px" }}
          />
          Create Escalation
        </CommonButton>
      </div>
      <div className="issues-table-container">
        <CommonTable
          rows={escalationList}
          columns={columns}
          getRowId={(row) => row?.id}
          toolbar
          moduleName={"Escalate"}
        />
      </div>

      {/* Create/Edit Escalation Modal */}
      <CommonModal
        isOpen={modal?.open}
        handleClose={() => {
          setModal({ data: null, open: false, type: null });
        }}
        title={getModalTitle()}
        isAdd={modal?.type === 1}
        isUpdate={modal?.type === 2}
        handleAdd={() => {
          if (modal?.type === 1) {
            escalationFormik.current?.handleSubmit();
          }
        }}
        handleUpdate={() => {
          if (modal?.type === 2) {
            escalationFormik.current?.handleSubmit();
          }
        }}
         addBtnText="Create Escalation" // Custom text for add
        updateBtnText="Update Escalation" // Custom text for update
      >
        <AddEditEscalation_new
          // data={modal?.data}
          data={modal?.type === 2 ? specificescalation : modal?.data}
          escalationFormik={escalationFormik}
          handleClose={() => {
            setModal({ data: null, open: false, type: null });
          }}
          isEdit={modal?.type === 2}
        />
      </CommonModal>

      {/* Escalation Detail Modal */}
      <CommonModal
        isOpen={detailModal?.open}
        title={"Escalation Details"}
        handleClose={() => {
          setDetailModal({
            data: null,
            open: false,
          });
        }}
        maxWidth="lg"
      >
        <EscalationDetailModal 
          data={detailModal?.data?.escalation_levels || []} 
          moduleName="Escalation Details"
        />
      </CommonModal>
    </div>
  );
};

export default Escalation;