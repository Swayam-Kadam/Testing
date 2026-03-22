import CommonModal from "@/components/common/modal/CommonModal";
import { DownArrow, RightArrow } from "@/constants/images";
import React, { useState } from "react";
import { useSelector } from "react-redux";

// ---- Category Row ----
const CategoryRow = ({ cat, isOpen, onToggle }) => {
  const hasTypes = cat?.root_causes?.length > 0;

  return (
    <tr
      className="category-row"
      onClick={() => hasTypes && onToggle(cat.id)}
      style={{ cursor: hasTypes ? "pointer" : "default" }}
    >
      <td>
        <strong>
          {hasTypes && (
            <img
              className="arrow"
              src={isOpen ? DownArrow : RightArrow}
              alt="arrow"
              style={{ width: "16px", height: "16px", marginRight: "8px" }}
            />
          )}
          {cat?.title}
        </strong>
      </td>
      <td>
        <span className="badge bg-success">
          {cat?.is_active ? "Active" : "InActive"}
        </span>
      </td>
      <td>{cat?.region}</td>
      <td>{cat?.account_name}</td>
      <td>{cat?.project_name}</td>
    </tr>
  );
};

// ---- Type Row ----
const TypeRow = ({ type }) => {
  const [modal, setModal] = useState({
    isOpen: false,
  });

  return (
    <>
      <tr
        className="type-row"
        onClick={() => {
          setModal({ isOpen: true });
        }}
      >
        <td>
          <span className="code-circle">
            {type?.title?.split("")?.slice(0, 3)?.join("")?.toUpperCase()}
          </span>{" "}
          {type?.title}
          <i className="bi bi-lock ms-1"></i>
        </td>
        <td>
          <span className="badge bg-success">
            {type?.is_active ? "Active" : "InActive"}
          </span>
        </td>
        <td>-</td>
        <td>-</td>
        <td>-</td>
      </tr>
      <CommonModal
        isOpen={modal?.isOpen}
        title={"Edit Root Causes"}
        handleClose={() => {
          setModal({ isOpen: false });
        }}
      >
        <div className="col-12 d-flex mb-4">
          <div className="col-6">
            <label className="fw-bold" style={{ fontSize: "18px" }}>
              Root cause name
            </label>
          </div>
          <div className="col-6">
            <p style={{ fontSize: "18px" }}>{type?.title || "N/A"}</p>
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
              checked={type?.is_active}
              style={{ height: "20px", width: "20px" }}
            />
          </div>
        </div>
      </CommonModal>
    </>
  );
};

// ---- Main Component ----
const RootCauses = () => {
  const [openCategories, setOpenCategories] = useState([]); // store multiple open IDs
  const { root_cause_categories } = useSelector((state) => ({
    root_cause_categories: state?.setting?.settingList?.root_cause_categories,
  }));
  const toggleCategory = (id) => {
    setOpenCategories((prev) =>
      prev.includes(id) ? prev.filter((cid) => cid !== id) : [...prev, id]
    );
  };

  return (
    <div className="types-container mt-4">
      <table className="table table-hover align-middle">
        <thead>
          <tr>
            <th>Root cause category and root cause</th>
            <th>Status</th>
            <th>Region</th>
            <th>Account</th>
            <th>Project</th>
          </tr>
        </thead>
        <tbody>
          {root_cause_categories?.map((cat) => {
            const isOpen = openCategories.includes(cat.id);
            return (
              <React.Fragment key={cat.id}>
                <CategoryRow
                  cat={cat}
                  isOpen={isOpen}
                  onToggle={toggleCategory}
                />
                {isOpen &&
                  cat?.root_causes?.map((type, idx) => (
                    <TypeRow key={idx} type={type} />
                  ))}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>

      <p className="text-muted small">
        Showing {root_cause_categories?.length} issue categories
      </p>
    </div>
  );
};

export default RootCauses;
