import { useEffect } from "react";

export default function CleanCloudBooking() {
  useEffect(() => {
    // Load CleanCloud assets
    const cssId = "cleancloud-css";
    if (!document.getElementById(cssId)) {
      const link = document.createElement("link");
      link.id = cssId;
      link.rel = "stylesheet";
      link.href = "https://cleancloudapp.com/webapp/public/webapp/cleancloud.css";
      document.head.appendChild(link);
    }

    const jsId = "cleancloud-js";
    if (!document.getElementById(jsId)) {
      const script = document.createElement("script");
      script.id = jsId;
      script.src = "https://cleancloudapp.com/webapp/public/webapp/cleancloud.js";
      script.onload = () => {
        window.CleanCloudWebApp &&
          window.CleanCloudWebApp("#myStoreContainer", 26245, {
            width: "auto",
            height: "100%",
          });
      };
      document.body.appendChild(script);
    } else {
      // Already loaded
      window.CleanCloudWebApp &&
        window.CleanCloudWebApp("#myStoreContainer", 26245, {
          width: "auto",
          height: "100%",
        });
    }
  }, []);

  return (
    <div
      id="bookingToolWrapper"
      style={{ position: "fixed", left: 0, top: 0, width: "100%", height: "100%", overflow: "auto" }}
    >
      <div id="myStoreContainer"></div>
    </div>
  );
}
