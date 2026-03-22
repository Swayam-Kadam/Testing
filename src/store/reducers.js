import { combineReducers } from "@reduxjs/toolkit";
import dashboardReducer from "@/modules/dashboard/slice";
import loginReducer from "@/modules/login/slice/loginSlice";
import issuesReducer from "@/modules/issues/slice/index";
import settingReducer from "@/modules/settings/slice/index";
import escalationLevelReducer from "@/modules/escalation/slice/index";

const reducer = combineReducers({
  dashboard: dashboardReducer,
  login: loginReducer,
  issues: issuesReducer,
  setting: settingReducer,
  escalationLevel: escalationLevelReducer,
});
export default reducer;
