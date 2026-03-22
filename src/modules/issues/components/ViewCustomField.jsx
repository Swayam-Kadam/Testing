import { getStatusByValue } from "@/modules/issues/constant";
import moment from "moment";

const ViewCustomField = ({ data }) => {

  return (
    <div className="col-12 view-deleted-issue">

      {/* Custom Fields Table */}
      {data?.customfields && data.customfields.length > 0 && (
        <div className="mt-4">
          
          <div className="table-responsive">
            <table className="table  table-hover align-middle">
              <thead className="">
                <tr>
                  <th width="50%">Field Title</th>
                  
                  <th width="50%">Value</th>
                </tr>
              </thead>
              <tbody>
                {data.customfields.map((field, index) => (
                  <tr key={index}>
                    <td>
                      <span className="text-dark">{field?.title || "N/A"}</span>
                    </td>
                    
                    <td>
                      {Array.isArray(field?.value) 
                        ? field.value.map((val, i) => (
                            <span key={i} className="badge bg-light text-dark me-1">
                              {val}
                            </span>
                          ))
                        : <span className="text-dark">{field?.value || "N/A"}</span>
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Message when no custom fields */}
      {(!data?.customfields || data.customfields.length === 0) && (
        <div className="mt-4 text-center py-4">
          <h6 className="fw-bold text-muted">Custom Fields</h6>
          <p className="text-muted">No custom fields available for this issue</p>
        </div>
      )}
    </div>
  );
};

export default ViewCustomField;