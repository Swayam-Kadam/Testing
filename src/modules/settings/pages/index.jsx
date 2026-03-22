import { useEffect, useState } from "react";
import Types from "../components/Types";
import CustomField from "../components/CustomFields";
// import Permission from "../components/Permission";
import RootCauses from "../components/RootCauses";
import Templates from "../components/Templates";
import Statuses from "../components/Statuses";
import { useDispatch, useSelector } from "react-redux";
import { fetchSettings,fetchCustomizedField } from "../slice";
import PageLoader from "@/components/common/loaders/PageLoader";

const Setting = () => {
  const dispatch = useDispatch();
  const { project, settingListLoading, account, region } = useSelector(
    (state) => ({
      project: state?.dashboard?.project,
      account: state?.dashboard?.account,
      region: state?.dashboard?.region,
      settingListLoading: state?.setting?.settingListLoading,
    })
  );
  const [currentTab, setCurrentTab] = useState("Types");

  const tabs = [
    "Types",
    "Customised fields",
    // "Permissions",
    "Root causes",
    "Templates",
    "Statuses",
  ];

  const checkCurrentTab = () => {
    switch (currentTab) {
      case "Types":
        return <Types />;
        case "Customised fields":
          return <CustomField />;
      //   case "Permissions":
      //     return <Permission />;
      case "Root causes":
        return <RootCauses />;
      case "Templates":
        return <Templates />;
      case "Statuses":
        return <Statuses />;
      default:
        break;
    }
  };

  const handleFetchSetting = () => {
    let payload = {
      project_id: project,
      account_id: account,
      region: region,
    };
    dispatch(fetchSettings(payload));
    dispatch(fetchCustomizedField(payload));
  };

  useEffect(() => {
    handleFetchSetting();
  }, [project, account, region]);

  return (
    <div className="setting-container">
      {settingListLoading ? (
        <PageLoader loadingState />
      ) : (
        <>
          <div className="setting-headers">
            {tabs.map((tab) => (
              <p
                key={tab}
                className={currentTab === tab ? "tab-item active" : "tab-item"}
                onClick={() => setCurrentTab(tab)}
              >
                {tab}
              </p>
            ))}
          </div>
          <div className="tab-container">{checkCurrentTab()}</div>
        </>
      )}
    </div>
  );
};

export default Setting;
