import { lazy } from "react";
export const Dashboard = lazy(() => import("@/modules/dashboard/pages"));
export const _404 = lazy(() => import("@/components/common/_404"));
export const Login = lazy(() => import("@/modules/login/pages"));
export const SignUp = lazy(() => import("@/modules/login/components/SignUp"));
export const ForgotPassword = lazy(() =>
  import("@/modules/login/components/ForgotPassword")
);
export const ResetPassword = lazy(() =>
  import("@/modules/login/components/ResetPassword")
);
export const PrivacyPolicy = lazy(() =>
  import("@/modules/login/components/PrivacyPolicy")
);
export const TermsCondition = lazy(() =>
  import("@/modules/login/components/Terms&Condition")
);
export const Issues = lazy(() => import("@/modules/issues/pages/index"));
export const Sync = lazy(() => import("@/modules/sync/pages/index"));
export const DeletedIssues = lazy(() =>
  import("@/modules/deletedIssue/pages/index")
);
export const Setting = lazy(() => import("@/modules/settings/pages/index"));
export const Profile = lazy(() => import("@/modules/profile/pages/index"));
export const Escalation = lazy(() =>
  import("@/modules/escalation/pages/index")
);