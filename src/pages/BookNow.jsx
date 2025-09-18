import { useEffect } from "react";

export default function BookNow() {
  useEffect(() => {
    // Load CleanCloud CSS
    const cssLink = document.createElement("link");
    cssLink.rel = "stylesheet";
    cssLink.href =
      "https://cleancloudapp.com/webapp/public/webapp/cleancloud.css";
    document.head.appendChild(cssLink);

    // Load CleanCloud script
    const script = document.createElement("script");
    script.src = "https://cleancloudapp.com/webapp/public/webapp/cleancloud.js";
    script.async = true;
    script.onload = () => {
      if (window.CleanCloudWebApp) {
        window.CleanCloudWebApp("#myStoreContainer", 26245, {
          height: "100%",
          width: "auto",
        });
      }
    };
    document.body.appendChild(script);

    // Tracking UTM params
    (function () {
      const params = new URL(document.location.toString()).searchParams;
      if (
        ["utm_source", "utm_term", "utm_campaign", "utm_medium"].some((m) =>
          params.has(m)
        )
      ) {
        window.localStorage.setItem(
          "_cc_utm",
          JSON.stringify({
            source: params.get("utm_source"),
            term: params.get("utm_term"),
            medium: params.get("utm_medium"),
            campaign: params.get("utm_campaign"),
          })
        );
      }
    })();
  }, []);

  return (
    <div
      id="bookingToolWrapper"
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        width: "100%",
        height: "100%",
        overflow: "auto",
      }}
    >
      <div id="myStoreContainer"></div>
    </div>
  );
}
