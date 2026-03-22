import { useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getAccessTokenAutodesk, getSyncData } from "../slice";
import { getUserProfile, setPageLoader } from "@/modules/login/slice/loginSlice";
import routesConstants from "@/routes/routesConstants";

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const hasFetched = useRef(false); // flag to avoid multiple calls

  const code = searchParams.get("code");

  useEffect(() => {
    if (code && !hasFetched.current) {
      dispatch(setPageLoader(true));
      hasFetched.current = true; // mark as called
      dispatch(getAccessTokenAutodesk(code)).then((res) => {
        // handle response if needed
        if (res?.payload?.status === 200) {
          dispatch(getSyncData()).then((res) => {
            dispatch(setPageLoader(false));
            dispatch(getUserProfile());
            navigate(routesConstants.DASHBOARD);
          });
        }
        dispatch(setPageLoader(false));
      });
    }
  }, [code, dispatch]);

  return <div className="">Dashboard</div>;
};

export default Dashboard;
