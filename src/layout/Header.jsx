import { useDispatch, useSelector } from "react-redux";
import Cookies, { cookieKeys } from "@/services/cookies";
import { BlueUserIcon } from "@/constants/images";
import { Link, useNavigate } from "react-router-dom";
import routesConstants from "@/routes/routesConstants";
import { getUserProfile, logout } from "@/modules/login/slice/loginSlice";
import { profileMenuItems } from "@/constants/ConstantConfig";
import { Menu } from "lucide-react";
import { FaRegBuilding } from "react-icons/fa";
import { useState, memo, useCallback, useEffect } from "react";
import { ConnectButton, GlobalIcon, MenuItem } from "./component";
import CommonButton from "@/components/common/buttons/CommonButton";
import {
  getAllAccountByRegion,
  getAllProjectsByAccount,
  getAllRegion,
  setAccount,
  setAccountList,
  setProject,
  setProjectList,
  setRegion,
} from "@/modules/dashboard/slice";
import CommonSelect from "@/components/common/dropdown/CommonSelect";
import CommonAutocomplete from "@/components/common/dropdown/CommonAutocomplete";
import moment from "moment";
import { Settings2 } from "lucide-react";
import conf from "@/conf/conf";
// ----- Header Component -----
const Header = ({ toggleSidebar }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    account,
    accountListLoading,
    accountList,
    region,
    regionList,
    regionListLoading,
    project,
    projectList,
    projectListLoading,
    userProfile,
    userProfileLoading,
  } = useSelector((state) => ({
    regionListLoading: state?.dashboard?.regionListLoading,
    regionList: state?.dashboard?.regionList,
    region: state?.dashboard?.region,
    accountListLoading: state?.dashboard?.accountListLoading,
    accountList: state?.dashboard?.accountList,
    account: state?.dashboard?.account,
    projectListLoading: state?.dashboard?.projectListLoading,
    projectList: state?.dashboard?.projectList,
    project: state?.dashboard?.project,
    userProfile: state?.login?.userProfile,
    userProfileLoading: state?.login?.userProfileLoading,
  }));
  const Autodesk = Cookies.get(cookieKeys.AUTODESK);
  const accounts = [
    "msl.avataratechnobiz@gmail.com",
    "msl.avataratechnobiz01@gmail.com",
  ];

  const [selectedAccount, setSelectedAccount] = useState(accounts[0]);
  const [currentTab, setCurrentTab] = useState(1);
  const [profilImage,setProfileImage] = useState();

  const handleLogout = useCallback(() => {
    dispatch(logout());
    Cookies.clear();
    navigate(routesConstants.LOGIN, { replace: true });
  }, [dispatch, navigate]);

  useEffect(() => {
    dispatch(getAllRegion());
    dispatch(getUserProfile());
  }, []);
  useEffect(()=>{
    console.log("1",userProfile)
    setProfileImage(`${conf.ImageURL}${userProfile?.profile_image}`)
    console.log("2",userProfile)
    console.log("3",userProfile?.profile_image)
    console.log("4",userProfile)
  },[userProfile,dispatch])
  return (
    <header className="header_block">
      <div className="header_content">
        {/* Sidebar toggle + Account dropdown */}
        <div className="sidebar_toggle d-flex align-items-center gap-3">
          <Menu size={24} onClick={toggleSidebar} />

          <div className="headers-filters">
            <CommonAutocomplete
              onChange={(event, newValue) => {
                if (newValue?.value) {
                  dispatch(setRegion(newValue?.value));
                  dispatch(getAllAccountByRegion(newValue?.value));
                } else {
                  dispatch(setRegion(null));
                }
                dispatch(setAccount(null));
                dispatch(setAccountList([]));
                dispatch(setProject(null));
                dispatch(setProjectList([]));
              }}
              options={regionList}
              label="Select a Region"
              loading={regionListLoading}
              value={regionList?.find((item) => item?.value === region) || null}
            />
            <CommonAutocomplete
              onChange={(event, newValue) => {
                if (newValue?.value) {
                  dispatch(setAccount(newValue?.value));
                  dispatch(getAllProjectsByAccount(newValue?.value));
                } else {
                  dispatch(setAccount(null));
                }
                dispatch(setProject(null));
                dispatch(setProjectList([]));
              }}
              options={accountList}
              label="Select a Account"
              loading={accountListLoading}
              value={
                accountList?.find((item) => item?.value === account) || null
              }
            />
            <CommonAutocomplete
              onChange={(event, newValue) => {
                if (newValue?.value) {
                  dispatch(setProject(newValue?.value));
                } else {
                  dispatch(setProject(null));
                }
              }}
              options={projectList}
              label="Select a Project"
              loading={projectListLoading}
              value={
                projectList?.find((item) => item?.value === project) || null
              }
            />
            {userProfile?.last_synced && (
              <CommonButton className={"acc-status"}>
                Synced on{" "}
                {moment(userProfile?.last_synced).format(
                  "DD MMMM YYYY [at] hh:mm A"
                )}
              </CommonButton>
            )}
          </div>
          <div className="mobile-header-filters">
            <div className="dropdown">
              <div
                className=""
                id="dropdownMenuSetting"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <Settings2 />
              </div>
              <ul
                className="dropdown-menu animate slideIn p-3"
                aria-labelledby="dropdownMenuSetting"
              >
                <li className="mb-2">
                  <CommonAutocomplete
                    onChange={(event, newValue) => {
                      if (newValue?.value) {
                        dispatch(setRegion(newValue?.value));
                        dispatch(getAllAccountByRegion(newValue?.value));
                      } else {
                        dispatch(setRegion(null));
                      }
                      dispatch(setAccount(null));
                      dispatch(setAccountList([]));
                      dispatch(setProject(null));
                      dispatch(setProjectList([]));
                    }}
                    options={regionList}
                    label="Select a Region"
                    loading={regionListLoading}
                    value={
                      regionList?.find((item) => item?.value === region) || null
                    }
                  />
                </li>
                <li className="mb-2">
                  <CommonAutocomplete
                    onChange={(event, newValue) => {
                      if (newValue?.value) {
                        dispatch(setAccount(newValue?.value));
                        dispatch(getAllProjectsByAccount(newValue?.value));
                      } else {
                        dispatch(setAccount(null));
                      }
                      dispatch(setProject(null));
                      dispatch(setProjectList([]));
                    }}
                    options={accountList}
                    label="Select a Account"
                    loading={accountListLoading}
                    value={
                      accountList?.find((item) => item?.value === account) ||
                      null
                    }
                  />
                </li>
                <li className="mb-2">
                  <CommonAutocomplete
                    onChange={(event, newValue) => {
                      if (newValue?.value) {
                        dispatch(setProject(newValue?.value));
                      } else {
                        dispatch(setProject(null));
                      }
                    }}
                    options={projectList}
                    label="Select a Project"
                    loading={projectListLoading}
                    value={
                      projectList?.find((item) => item?.value === project) ||
                      null
                    }
                  />
                </li>
                <li className="mb-2">
                  {userProfile?.last_synced && (
                    <CommonButton className={"acc-status"}>
                      Synced on{" "}
                      {moment(userProfile?.last_synced).format(
                        "DD MMMM YYYY [at] hh:mm A"
                      )}
                    </CommonButton>
                  )}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* User Profile Dropdown */}
        <div className="user">
          {/* <ConnectButton /> */}
          {/* <GlobalIcon /> */}
          <div className="dropdown loggedAccount">
            <div
              className="user border-0 custom-dropdown-toggle cursor-pointer"
              id="dropdownMenuButton1"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              {/* <img src={BlueUserIcon} alt="User Avatar" /> */}

              <img src={userProfileLoading ?
              BlueUserIcon : profilImage} alt="User Avatar" />
            </div>

            <ul
              className="dropdown-menu animate slideIn p-2"
              aria-labelledby="dropdownMenuButton1"
            >
              {profileMenuItems?.map((item, index) => (
                <li
                  key={index}
                  className={item.text === "Logout" ? "" : "border-bottom"}
                >
                  <Link
                    className="dropdown-item accountSettings"
                    to={item.link}
                    onClick={item.text === "Logout" ? handleLogout : undefined}
                  >
                    {item.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
};

export default memo(Header);
