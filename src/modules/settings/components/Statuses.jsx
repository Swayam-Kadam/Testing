import CommonModal from "@/components/common/modal/CommonModal";
import { DownArrow, RightArrow } from "@/constants/images";
import { getStatusByValue } from "@/modules/issues/constant";
import React, { useState } from "react";
import { useSelector } from "react-redux";

// ---- Category Row ----
const CategoryRow = ({ cat }) => {
  const [modal, setModal] = useState({
    isOpen: false,
  });
  return (
    <>
      <tr
        className="category-row"
        onClick={() => {
          setModal({ isOpen: true });
        }}
        style={{ cursor: "pointer" }}
      >
        <td>
          <strong>{getStatusByValue(cat?.status)}</strong>
        </td>
        <td>{cat?.description || "-"}</td>
        <td>
          <span className="badge bg-success">
            {cat?.is_active ? "Active" : "Inactive"}
          </span>
        </td>
      </tr>
      <CommonModal
        isOpen={modal?.isOpen}
        title={"Edit Status"}
        handleClose={() => {
          setModal({ isOpen: false });
        }}
      >
        <div className="col-12 d-flex mb-4">
          <div className="col-6">
            <label className="fw-bold" style={{ fontSize: "18px" }}>
              Status name
            </label>
          </div>
          <div className="col-6">
            <p style={{ fontSize: "18px" }}>
              {getStatusByValue(cat?.status) || "N/A"}
            </p>
          </div>
        </div>
        <div className="col-12 d-flex">
          <div className="col-6">
            <label className="fw-bold" style={{ fontSize: "18px" }}>
              Active
            </label>
          </div>
          <div className="col-6">
            <input
              type="checkbox"
              checked={cat?.is_active}
              style={{ height: "20px", width: "20px" }}
            />
          </div>
        </div>
      </CommonModal>
    </>
  );
};

// ---- Main Component ----
const Statuses = () => {
  const { issue_statuses } = useSelector((state) => ({
    issue_statuses: state?.setting?.settingList?.issue_statuses,
  }));

  return (
    <div className="types-container mt-4">
      <table className="table table-hover align-middle">
        <thead>
          <tr>
            <th>Issue status</th>
            <th>Description</th>
            <th>Visibility</th>
          </tr>
        </thead>
        <tbody>
          {issue_statuses?.map((cat) => {
            return (
              <React.Fragment key={cat.id}>
                <CategoryRow cat={cat} />
              </React.Fragment>
            );
          })}
        </tbody>
      </table>

      <p className="text-muted small">
        Showing {issue_statuses?.length} issue categories
      </p>
    </div>
  );
};

export default Statuses;
