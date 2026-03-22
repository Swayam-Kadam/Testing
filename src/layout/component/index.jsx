import { Popover, Whisper, Button, Dropdown } from "rsuite";
import { Globe } from "lucide-react";
import { forwardRef, memo, useRef, useState } from "react";
import { FaCaretDown, FaCaretUp, FaRegBuilding } from "react-icons/fa";
import CommonButton from "@/components/common/buttons/CommonButton";
import CommonModal from "@/components/common/modal/CommonModal";
import { AutoDeskLogo } from "@/constants/images";
import CommonInputTextField from "@/components/common/inputTextField/CommonInputTextField";
import { useNavigate } from "react-router-dom";
import conf from "@/conf/conf";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllAccountByRegion,
  setAccount,
  setRegion,
} from "@/modules/dashboard/slice";

const MenuPopover = forwardRef(
  (
    { onSelect, regionList, handleClickEvent, selectedRegion, ...rest },
    ref
  ) => (
    <Popover ref={ref} {...rest} full>
      <Dropdown.Menu onSelect={onSelect}>
        {regionList?.map((region, index) => (
          <Dropdown.Item
            key={region.id}
            eventKey={index + 1}
            onClick={handleClickEvent}
            value={selectedRegion}
            className={selectedRegion === region ? "active-region" : ""}
          >
            {region}
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </Popover>
  )
);

export const GlobalIcon = ({}) => {
  const dispatch = useDispatch();
  const ref = useRef();
  const { regionList, regionListLoading, region } = useSelector((state) => ({
    regionListLoading: state?.dashboard?.regionListLoading,
    regionList: state?.dashboard?.regionList,
    region: state?.dashboard?.region,
  }));
  const [open, setOpen] = useState(false);

  const handleSelectMenu = (eventKey, event) => {
    ref.current.close();
  };
  const handleClickEvent = (e) => {
    const selectedRegion = e.target.innerText;
    dispatch(setRegion(selectedRegion));
    dispatch(getAllAccountByRegion(selectedRegion));
    ref.current.close();
  };
  return (
    <>
      <Whisper
        placement="bottomStart"
        controlId="control-id-with-dropdown"
        trigger="click"
        ref={ref}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        speaker={
          <MenuPopover
            onSelect={handleSelectMenu}
            regionList={regionList}
            handleClickEvent={handleClickEvent}
            selectedRegion={region}
          />
        }
      >
        <Button style={{ borderColor: "#000", border: "1px solid" }}>
          <Globe className="me-2" />
          {open ? <FaCaretUp /> : <FaCaretDown />}
        </Button>
      </Whisper>
    </>
  );
};

export const ConnectButton = () => {
  const navigate = useNavigate();
  const [modal, setModal] = useState(false);
  const handleAccConnection = () => {
    setModal(true);
  };
  const handleConnect = () => {
    const params = new URLSearchParams();
    const clientId = "63MgsPS1AwdYVUKG2xBMP6fx55tqjIXltlwE2AWzhLyWHuCM";
    const url =
      "https://developer.api.autodesk.com/authentication/v2/authorize";
    params.append("response_type", "code");
    params.append("client_id", clientId);
    params.append("redirect_uri", `${conf.cookieDomain}/dashboard`);
    params.append("scope", "data:read data:write account:read account:write"); // keep it simple firs
    window.location.href = `${url}?${params.toString()}`;
  };
  return (
    <>
      {/* <CommonButton className={"connect-to-acc"} onClick={handleAccConnection}>
        Sync ACC Data
      </CommonButton> */}
      <CommonModal
        isOpen={modal}
        handleClose={() => setModal(false)}
        isFooter={false}
        title={"Connect to your Autodesk Account"}
      >
        <div className="autodesk-card d-flex flex-column justify-content-center align-items-center text-center">
          <div className="logo mb-3">
            <img
              src={AutoDeskLogo}
              alt="Autodesk Logo"
              className="autodesk-logo"
            />
          </div>

          <p className="connect-text">Click to connect with Autodesk</p>

          <button className="btn connect-btn mt-2" onClick={handleConnect}>
            CONNECT
          </button>
        </div>
      </CommonModal>
    </>
  );
};

// ----- MenuItem Component -----
const tabs = [
  { id: 1, label: "Account" },
  { id: 2, label: "Projects" },
  { id: 3, label: "Templates" },
];

const AccountTab = () => {
  const dispatch = useDispatch();
  const { accountList, accountListLoading, account } = useSelector((state) => ({
    accountListLoading: state?.dashboard?.accountListLoading,
    accountList: state?.dashboard?.accountList,
    account: state?.dashboard?.account,
  }));
  return (
    <>
      {accountList?.map?.((item) => (
        <div
          style={{
            display: "flex",
            height: "50px",
            alignItems: "center",
            gap: "12px",
            paddingLeft: "12px",
          }}
          className={`${item?.account_id === account ? "active-account" : ""}`}
          key={item?.account_id}
          onClick={() => {
            dispatch(setAccount(item?.account_id));
          }}
        >
          <FaRegBuilding className="text-secondary" />
          <p>{item?.name}</p>
        </div>
      ))}
    </>
  );
};

export const MenuItem = memo(({ currentTab, onTabChange }) => (
  <div
    className="dropdown-menu shadow-sm"
    aria-labelledby="accountsDropdown"
    data-toggle="popover"
  >
    <CommonInputTextField
      placeHolder={`Search ${
        currentTab === 1
          ? "Accounts"
          : currentTab === 2
          ? "Projects"
          : "Templates"
      } by name ${currentTab === 2 ? "or number" : ""}...`}
      mainDiv="search"
      className="common-input-field"
      searchIcon
    />

    <div className="main-button-container">
      <div className="button-container">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={currentTab === tab.id ? "active-tab" : ""}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>

    <div className="tab-container">
      {/* Render content based on tab here */}
      {currentTab === 1 && (
        <div className="tab-content">
          <AccountTab />
        </div>
      )}
      {currentTab === 2 && <div className="tab-content">Projects Content</div>}
      {currentTab === 3 && <div className="tab-content">Templates Content</div>}
    </div>
  </div>
));
