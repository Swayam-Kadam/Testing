// import CommonButton from "@/components/common/buttons/CommonButton";
// import CommonModal from "@/components/common/modal/CommonModal";
// import { DownArrow, RightArrow } from "@/constants/images";
// import { getStatusByValue } from "@/modules/issues/constant";
// import React, { useEffect, useRef, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { PlusIcon } from "@/constants/images";
// import CreateCustomFieldForm from "./CreateCustomFieldForm";
// import { addCustomField,deleteCustomField,fetchCustomizedField} from "../slice";
// import { toast } from "react-toastify";
// import { Trash } from "lucide-react";
// import CustomSweetAlert from "@/components/common/confirmationPopUp/CustomSweetAlert";

// // ---- Category Row ----
// const CategoryRow = ({ cat,handleFetchCustomizedField }) => {
//   const [modal, setModal] = useState({
//     isOpen: false,
//   });
//   const dispatch = useDispatch()
  
//   return (
//     <>
//       <tr
//         className="category-row"
//         style={{ cursor: "pointer" }}
//       >
//         <td 
//         onClick={() => {
//           setModal({ isOpen: true });
//         }}>
//           <strong>{cat?.title}</strong>
//         </td>
//         <td 
//         onClick={() => {
//           setModal({ isOpen: true });
//         }}>{cat?.field_type || "-"}</td>
//         <td 
//         onClick={() => {
//           setModal({ isOpen: true });
//         }}>
//             {cat?.description}
//         </td>
//         <td 
//         onClick={() => {
//           setModal({ isOpen: true });
//         }}>
//           {cat?.region || "-"}
//         </td>
//         <td 
//         onClick={() => {
//           setModal({ isOpen: true });
//         }}>
//           {cat?.account_name || "-"}
//         </td>
//         <td 
//         onClick={() => {
//           setModal({ isOpen: true });
//         }}>
//           {cat?.project_name || "-"}
//         </td>
//         <td className="text-danger"
//           onClick={() => {
//                 CustomSweetAlert(
//                   "Permanent Delete",
//                   "Are you sure you would like to delete this issue permanently?",
//                   "Error",
//                   true,
//                   "Confirm",
//                   "Cancel",
//                   (result) => {
//                     if (result.isConfirmed) {
//                       dispatch(deleteCustomField(cat?.id)).then(
//                         (res) => {
//                           if (res?.payload?.status === 200 || res?.payload?.status === 204) {
//                             toast.success(
//                               "Issue deleted permanently successfully."
//                             );
//                             handleFetchCustomizedField();
//                           }
                          
//                         }
//                       );
//                     }
//                   }
//                 );
//               }}>
//           {<Trash/>}
//         </td>
//       </tr>
//       <CommonModal
//         isOpen={modal?.isOpen}
//         title={"Edit Status"}
//         handleClose={() => {
//           setModal({ isOpen: false });
//         }}
//       >
//         <div className="col-12 d-flex mb-4">
//           <div className="col-6">
//             <label className="fw-bold" style={{ fontSize: "18px" }}>
//               Status name
//             </label>
//           </div>
//           <div className="col-6">
//             <p style={{ fontSize: "18px" }}>
//               {cat?.title || "N/A"}
//             </p>
//           </div>
//         </div>
//         <div className="col-12 d-flex">
//           <div className="col-6">
//             <label className="fw-bold" style={{ fontSize: "18px" }}>
//               Active
//             </label>
//           </div>
//           <div className="col-6">
//             <input
//               type="checkbox"
//               checked={cat?.is_active}
//               style={{ height: "20px", width: "20px" }}
//             />
//           </div>
//         </div>
//       </CommonModal>
//     </>
//   );
// };

// // ---- Main Component ----
// const CustomFields = () => {
//   const formRef = useRef();
//   const dispatch = useDispatch()

//   const handleFetchCustomizedField = () => {
//       let payload = {
//         project_id: project,
//         account_id: account,
//         region: region,
//       };
//       dispatch(fetchCustomizedField(payload));
//     };

//   const handleSubmit = (payload) => {
//     console.log("Final payload to send to API:", payload);
//     // Here you would typically make your API call
//     // Example:
//     dispatch(addCustomField(payload)).then((res) => {
//       if (res?.payload?.status === 201) {
//         toast.success("Custom field created successfully!");
//         setModal({ isOpen: false });
//         handleFetchCustomizedField()
//       }
//     });
//   };
//   const[modal,setModal]=useState({ open: false, type: 1, data: null })
//   const { issue_statuses,customField,project,account, region } = useSelector((state) => ({
//     issue_statuses: state?.setting?.settingList?.issue_statuses,
//     customField:state?.setting?.customField,
//     project: state?.dashboard?.project,
//     account: state?.dashboard?.account,
//     region: state?.dashboard?.region,
//   }));

  
//     useEffect(() => {
//       console.log(customField)
//     }, [project, account, region,customField]);

//   return (
//     <div className="types-container mt-4">
//       <div className="d-flex justify-content-start mb-3 issue-header">
//         <CommonButton
//           className="create-isssue-btn"
//           style={{width:'12rem'}}
//           onClick={() => setModal({ open: true, type: 1, data: null })}
//         >
//           <img
//             src={PlusIcon}
//             style={{ height: "19px", width: "19px", marginRight: "5px" }}
//           />
//           Create Custom Field
//         </CommonButton>
//       </div>
//       <table className="table table-hover align-middle">
//         <thead>
//           <tr>
//             <th>Customized Field Title</th>
//             <th>Type</th>
//             <th>Description</th>
//             <th>Region</th>
//             <th>Account</th>
//             <th>Project</th>
//             <th>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {customField?.map((cat) => {
//             return (
//               <React.Fragment key={cat.id}>
//                 <CategoryRow cat={cat}  handleFetchCustomizedField={handleFetchCustomizedField}/>
//               </React.Fragment>
//             );
//           })}
//         </tbody>
//       </table>

//       <p className="text-muted small">
//         Showing {customField?.length} issue categories
//       </p>

//       <CommonModal
//       isOpen={modal.open}
//       title={"Create Custom Field"}
//      handleClose={() => {
//           setModal({ isOpen: false });
//         }}
//       isAdd
//       scrollable
//       handleAdd={() => {
//         if (formRef.current) {
//           formRef.current.handleSubmit();
//         }
//       }}
//       addBtnText="Create Field"
//     >
//       <CreateCustomFieldForm
//         formRef={formRef}
//         handleClose={() => {
//           setModal({ isOpen: false });
//         }}
//         onSubmit={handleSubmit}
//       />
//     </CommonModal>

//     </div>
//   );
// };

// export default CustomFields;



import CommonButton from "@/components/common/buttons/CommonButton";
import CommonModal from "@/components/common/modal/CommonModal";
import { DownArrow, RightArrow } from "@/constants/images";
import { getStatusByValue } from "@/modules/issues/constant";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PlusIcon } from "@/constants/images";
import CreateCustomFieldForm from "./CreateCustomFieldForm";
import { addCustomField, deleteCustomField, fetchCustomizedField, updateCustomField } from "../slice";
import { toast } from "react-toastify";
import { Trash } from "lucide-react";
import CustomSweetAlert from "@/components/common/confirmationPopUp/CustomSweetAlert";

// ---- Category Row ----
const CategoryRow = ({ cat, handleFetchCustomizedField, handleEdit }) => {
  const [deleteModal, setDeleteModal] = useState(false);
  const dispatch = useDispatch();
  
  return (
    <>
      <tr
        className="category-row"
        style={{ cursor: "pointer" }}
      >
        <td onClick={() => handleEdit(cat)}>
          <strong>{cat?.title}</strong>
        </td>
        <td onClick={() => handleEdit(cat)}>{cat?.field_type || "-"}</td>
        <td onClick={() => handleEdit(cat)}>
          {cat?.description}
        </td>
        <td onClick={() => handleEdit(cat)}>
          {cat?.region || "-"}
        </td>
        <td onClick={() => handleEdit(cat)}>
          {cat?.account_name || "-"}
        </td>
        <td onClick={() => handleEdit(cat)}>
          {cat?.project_name || "-"}
        </td>
        <td className="text-danger"
          onClick={() => {
            CustomSweetAlert(
              "Permanent Delete",
              "Are you sure you would like to delete this custom field permanently?",
              "Error",
              true,
              "Confirm",
              "Cancel",
              (result) => {
                if (result.isConfirmed) {
                  dispatch(deleteCustomField(cat?.id)).then(
                    (res) => {
                      if (res?.payload?.status === 200 || res?.payload?.status === 204) {
                        toast.success(
                          "Custom field deleted successfully."
                        );
                        handleFetchCustomizedField();
                      }
                    }
                  );
                }
              }
            );
          }}>
          {<Trash/>}
        </td>
      </tr>
    </>
  );
};

// ---- Main Component ----
const CustomFields = () => {
  const formRef = useRef();
  const dispatch = useDispatch();

  const [modal, setModal] = useState({ 
    open: false, 
    type: 1, // 1 for create, 2 for edit
    data: null 
  });

  const handleFetchCustomizedField = () => {
    let payload = {
      project_id: project,
      account_id: account,
      region: region,
    };
    dispatch(fetchCustomizedField(payload));
  };

  const handleCreateSubmit = (payload) => {
    console.log("Final payload to send to API:", payload);
    dispatch(addCustomField(payload)).then((res) => {
      if (res?.payload?.status === 201) {
        toast.success("Custom field created successfully!");
        setModal({ open: false, type: 1, data: null });
        handleFetchCustomizedField();
      }
    });
  };

  const handleEditSubmit = (payload) => {
    console.log("Final payload for update:", payload);
    let id = modal.data.id
    console.log("ID",id)
    dispatch(updateCustomField({
      id:modal.data.id
      ,...payload 
    })).then((res) => {
      if (res?.payload?.status === 200) {
        toast.success("Custom field updated successfully!");
        setModal({ open: false, type: 1, data: null });
        handleFetchCustomizedField();
      }
    });
  };

  const handleEdit = (fieldData) => {
    setModal({ 
      open: true, 
      type: 2, // Edit mode
      data: fieldData 
    });
  };

  const { customField, project, account, region } = useSelector((state) => ({
    customField: state?.setting?.customField,
    project: state?.dashboard?.project,
    account: state?.dashboard?.account,
    region: state?.dashboard?.region,
  }));

  useEffect(() => {
    console.log(customField);
  }, [project, account, region, customField]);

  const getModalTitle = () => {
    return modal.type === 1 ? "Create Custom Field" : "Edit Custom Field";
  };

  const getAddButtonText = () => {
    return modal.type === 1 ? "Create Field" : "Update Field";
  };

  return (
    <div className="types-container mt-4">
      <div className="d-flex justify-content-start mb-3 issue-header">
        <CommonButton
          className="create-isssue-btn"
          style={{width:'12rem'}}
          onClick={() => setModal({ open: true, type: 1, data: null })}
        >
          <img
            src={PlusIcon}
            style={{ height: "19px", width: "19px", marginRight: "5px" }}
          />
          Create Custom Field
        </CommonButton>
      </div>
      <table className="table table-hover align-middle">
        <thead>
          <tr>
            <th>Customized Field Title</th>
            <th>Type</th>
            <th>Description</th>
            <th>Region</th>
            <th>Account</th>
            <th>Project</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {customField?.map((cat) => {
            return (
              <React.Fragment key={cat.id}>
                <CategoryRow 
                  cat={cat}  
                  handleFetchCustomizedField={handleFetchCustomizedField}
                  handleEdit={handleEdit}
                />
              </React.Fragment>
            );
          })}
        </tbody>
      </table>

      <p className="text-muted small">
        Showing {customField?.length} custom fields
      </p>

      <CommonModal
        isOpen={modal.open}
        title={getModalTitle()}
        handleClose={() => {
          setModal({ open: false, type: 1, data: null });
        }}
        isAdd
        scrollable
        handleAdd={() => {
          if (formRef.current) {
            formRef.current.handleSubmit();
          }
        }}
        addBtnText={getAddButtonText()}
      >
        <CreateCustomFieldForm
          formRef={formRef}
          handleClose={() => {
            setModal({ open: false, type: 1, data: null });
          }}
          onSubmit={modal.type === 1 ? handleCreateSubmit : handleEditSubmit}
          initialData={modal.data}
          isEdit={modal.type === 2}
        />
      </CommonModal>
    </div>
  );
};

export default CustomFields;

