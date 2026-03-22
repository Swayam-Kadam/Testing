import { GrClose } from "react-icons/gr";
import { Modal, ModalBody, ModalFooter, ModalHeader } from "reactstrap";
import CommonButton from "../buttons/CommonButton";

const CommonModal = ({
  isOpen,
  handleClose,
  isAdd = false,
  isUpdate = false,
  addBtnText = "Create",
  updateBtnText = "Update",
  handleAdd,
  handleUpdate,
  className,
  title,
  modalProps = {},
  children,
  maxWidth,
  onWheel,
  modalClassname,
  size,
  scrollable = false,
  isFooter = true,
}) => {
  const closeBtn = (
    <div className="gr-close-icon" onClick={handleClose}>
      <GrClose size={20} />
    </div>
  );
  return (
    <div>
      <Modal
        isOpen={isOpen}
        toggle={handleClose}
        className={`${className} modal-styles `}
        {...modalProps}
        centered
        style={{ maxWidth: maxWidth }}
        onWheel={onWheel}
        size={size ? size : "lg"}
        scrollable={scrollable}
      >
        <ModalHeader
          toggle={handleClose}
          close={closeBtn}
          className="header-title"
        >
          {title}
        </ModalHeader>
        <ModalBody className={modalClassname}>{children}</ModalBody>
        {isFooter && (
          <ModalFooter>
            {isAdd && (
              <CommonButton
                style={{
                  width: "fit-content",
                  padding: "10px 16px 10px 16px",
                }}
                onClick={handleAdd}
              >
                {addBtnText}
              </CommonButton>
            )}
            {isUpdate && (
              <CommonButton
                style={{
                  width: "fit-content",
                  padding: "10px 16px 10px 16px",
                }}
                onClick={handleUpdate}
              >
                {updateBtnText}
              </CommonButton>
            )}
            <CommonButton
              style={{
                width: "fit-content",
                padding: "10px 16px 10px 16px",
              }}
              onClick={handleClose}
            >
              Close
            </CommonButton>
          </ModalFooter>
        )}
      </Modal>
    </div>
  );
};

export default CommonModal;
