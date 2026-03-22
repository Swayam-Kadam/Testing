import conf from "@/conf/conf";
import { AutoDeskLogo } from "@/constants/images";

const Sync = () => {
  const handleConnect = () => {
    const urlDomain = conf.redirectUrl;
    const params = new URLSearchParams();
    const clientId = "63MgsPS1AwdYVUKG2xBMP6fx55tqjIXltlwE2AWzhLyWHuCM";
    const url =
      "https://developer.api.autodesk.com/authentication/v2/authorize";
    params.append("response_type", "code");
    params.append("client_id", clientId);
    params.append("redirect_uri", urlDomain);
    params.append("scope", "data:read data:write account:read account:write"); // keep it simple firs
    window.location.href = `${url}?${params.toString()}`;
  };
  return (
    <>
      <div
        className="autodesk-card d-flex flex-column justify-content-center align-items-center text-center"
        style={{ height: "80vh" }}
      >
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
    </>
  );
};
export default Sync;
