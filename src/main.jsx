import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";

function BookingApp() {
  useEffect(() => {
    // Inject CleanCloud JS + CSS
    const script = document.createElement("script");
    script.src = "https://cleancloudapp.com/webapp/public/webapp/cleancloud.js";
    script.onload = () => {
      if (window.CleanCloudWebApp) {
        window.CleanCloudWebApp("#myStoreContainer", 26245, {
          width: "100vw",
          height: "100vh",
        });
        console.log("✅ CleanCloud initialized");
      }
    };
    document.body.appendChild(script);

    // Keep checking every 500ms until iframe is injected
    const checkIframe = setInterval(() => {
      const iframe = document.querySelector("#myStoreContainer iframe");
      if (iframe) {
        iframe.style.backgroundColor = "#ffffff";
        iframe.setAttribute("allowTransparency", "true");
        iframe.style.border = "0";
        console.log("✅ iframe found and styled");

        try {
          const doc = iframe.contentDocument || iframe.contentWindow.document;
          if (doc && doc.body) {
            doc.body.style.backgroundColor = "#ffffff";
            console.log("✅ iframe inner doc updated");
          }
        } catch {
          console.log("⚠️ cross-origin, cannot modify iframe inner doc");
        }

        clearInterval(checkIframe); // stop once it’s ready
      }
    }, 500);

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://cleancloudapp.com/webapp/public/webapp/cleancloud.css";
    document.head.appendChild(link);

    // Run UTM tracker
    const params = new URL(document.location.toString()).searchParams;
    if (
      ["utm_source", "utm_term", "utm_campaign", "utm_medium"].some((m) =>
        params.has(m)
      )
    ) {
      localStorage.setItem(
        "_cc_utm",
        JSON.stringify({
          source: params.get("utm_source"),
          term: params.get("utm_term"),
          medium: params.get("utm_medium"),
          campaign: params.get("utm_campaign"),
        })
      );
      console.log("📊 UTM stored in localStorage");
    }

    return () => clearInterval(checkIframe); // cleanup
  }, []);

  return (
    <div
      id="myStoreContainer"
      style={{
        width: "100%",
        height: "100vh",
        margin: 0,
        padding: 0,
        backgroundColor: "#ffffff",
      }}
    />
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BookingApp />
  </React.StrictMode>
);
