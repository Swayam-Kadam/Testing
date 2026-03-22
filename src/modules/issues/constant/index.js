export const statusEnum = {
  Draft: "draft",
  Open: "open",
  Pending: "pending",
  Completed: "completed",
  Closed: "closed",
  In_Review: "in_review",
  Not_Approved: "not_approved",
  In_Dispute: "in_dispute",
  In_Progress: "in_progress",
};
export const statusOptions = [
  { value: statusEnum.Draft, label: "Draft" },
  { value: statusEnum.Open, label: "Open" },
  { value: statusEnum.Pending, label: "Pending" },
  { value: statusEnum.Completed, label: "Completed" },
  { value: statusEnum.Closed, label: "Closed" },
  { value: statusEnum.In_Review, label: "In Review" },
  { value: statusEnum.Not_Approved, label: "Not Approved" },
  { value: statusEnum.In_Dispute, label: "In Dispute" },
  { value: statusEnum.In_Progress, label: "In Progress" },
];

export const getStatusByValue = (status) => {
  let data = "";
  switch (status) {
    case statusEnum.Closed:
      data = "Closed";
      break;
    case statusEnum.Completed:
      data = "Completed";
      break;
    case statusEnum.Draft:
      data = "Draft";
      break;
    case statusEnum.In_Dispute:
      data = "In Dispute";
      break;
    case statusEnum.In_Progress:
      data = "In Progress";
      break;
    case statusEnum.In_Review:
      data = "In Review";
      break;
    case statusEnum.Not_Approved:
      data = "Not Approved";
      break;
    case statusEnum.Open:
      data = "Open";
      break;
    case statusEnum.Pending:
      data = "Pending";
      break;
    default:
      break;
  }
  return data;
};

export const ISSUE_LEVEL_CHOICES = [
  { value: "Critical", label: "Critical" },
  { value: "High", label: "High" },
  { value: "Medium", label: "Medium" },
  { value: "Low", label: "Low" },
];
