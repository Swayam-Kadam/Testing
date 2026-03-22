// import CommonTable from "@/components/common/dataTable/CommonTable"
// import AddIcon from "@mui/icons-material/Add";

// const IssueSetting = ({data = [], onAddNew, onEditSetting, isEdit = false}) => {

//     const columns = [
//         // { field: "escalation_level", headerName: "Escalate Level", width: 250 },
//         { 
//             field: "escalation_level", 
//             headerName: "Escalate Level", 
//             width: 250,
//             renderCell: (params) => {
//                 // Make escalation level clickable only in edit mode
//                 if (isEdit) {
//                     return (
//                         <div 
//                             style={{ 
//                                 cursor: "pointer", 
//                             }}
//                             onClick={() => onEditSetting(params.row)}
//                         >
//                             {params.value}
//                         </div>
//                     );
//                 }
//                 return <div>{params.value}</div>;
//             }
//         },
//         {
//           field: "escalate_after_hrs",  
//           headerName: "Escalate After (Hrs)",
//           width: 250,
//         },
//         { field: "next_level_after_hrs", headerName: "Escalate To Next Level(Hrs)", width: 250 },
//         { field: "escalation_emails", headerName: "Escalation Emails", width: 250 },
//         { field: "cc_emails", headerName: "CC Emails", width: 250 },
//         // { field: "primary_emails", headerName: "Primary Emails", width: 250 },
//     ];

//     return (
//         <div>
//             <CommonTable
//                 rows={data}
//                 columns={columns}
//                 getRowId={(row) => row?.id}
//                 toolbar
//             />
//         </div>
//     )
// }

// export default IssueSetting


import CommonTable from "@/components/common/dataTable/CommonTable"
import AddIcon from "@mui/icons-material/Add";

const IssueSetting = ({data = [], onAddNew, onEditIssue}) => {

    const columns = [
        { 
            field: "escalation_level", 
            headerName: "Escalate Level", 
            width: 250,
            renderCell: (params) => {
                return (
                    <div
                        onClick={() => {
                            if (onEditIssue) {
                                onEditIssue(params.row);
                            }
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
        {
            field: "escalate_after_hrs",  
            headerName: "Escalate After (Hrs)",
            width: 250,
        },
        { 
            field: "next_level_after_hrs", 
            headerName: "Escalate To Next Level(Hrs)", 
            width: 250 
        },
        { 
            field: "escalation_emails", 
            headerName: "Escalation Emails", 
            width: 250 
        },
        { 
            field: "cc_emails", 
            headerName: "CC Emails", 
            width: 250 
        },
    ];

    return (
        <div>
            
            <CommonTable
                rows={data}
                columns={columns}
                getRowId={(row) => row?.id}
                toolbar
            />
        </div>
    )
}

export default IssueSetting