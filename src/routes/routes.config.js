import routesConstants from "./routesConstants";
import {
  _404,
  Dashboard,
  DeletedIssues,
  Escalation,
  ForgotPassword,
  Issues,
  Login,
  PrivacyPolicy,
  Profile,
  ResetPassword,
  Setting,
  SignUp,
  Sync,
  TermsCondition,
} from "./routeImports";

const routesConfig = {
  common: [{ path: routesConstants._404, component: _404 }],
  private: [
    {
      path: routesConstants.DASHBOARD,
      component: Dashboard,
    },
    {
      path: routesConstants.ISSUES,
      component: Issues,
    },
    {
      path: routesConstants.DELETED_ISSUES,
      component: DeletedIssues,
    },
    {
      path: routesConstants.ESCALATION,
      component: Escalation,
    },
    {
      path: routesConstants.SETTING,
      component: Setting,
    },
    {
      path: routesConstants.PROFILE,
      component: Profile,
    },
    {
      path: routesConstants.CONNECT,
      component: Sync,
    },
  ],
  public: [
    { path: routesConstants?.LOGIN, component: Login },
    {
      path: routesConstants?.FORGOT_PASSWORD,
      component: ForgotPassword,
    },
    {
      path: routesConstants?.RESET_PASSWORD,
      component: ResetPassword,
    },
    {
      path: routesConstants?.SIGNUP,
      component: SignUp,
    },
    {
      path: routesConstants?.PRIVACY_POLICY,
      component: PrivacyPolicy,
    },
    {
      path: routesConstants?.TERMS_CONDITION,
      component: TermsCondition,
    },
  ],
};

export default routesConfig;
