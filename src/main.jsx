import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";

function BookingApp() {
  useEffect(() => {
    // Force page background white
    document.body.style.backgroundColor = "#ffffff";

    // --- Inject CleanCloud CSS ---
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://cleancloudapp.com/webapp/public/webapp/cleancloud.css";
    document.head.appendChild(link);

    // --- Capture UTMs ---
    const params = new URLSearchParams(window.location.search);
    let utm = {
      utm_source: params.get("utm_source") || "",
      utm_medium: params.get("utm_medium") || "",
      utm_campaign: params.get("utm_campaign") || "",
      utm_term: params.get("utm_term") || "",
    };

    if (
      utm.utm_source ||
      utm.utm_medium ||
      utm.utm_campaign ||
      utm.utm_term
    ) {
      localStorage.setItem("_cc_utm", JSON.stringify(utm));
      console.log("📊 UTM stored in localStorage", utm);
    }

    // --- Inject CleanCloud JS ---
    const script = document.createElement("script");
    script.src = "https://cleancloudapp.com/webapp/public/webapp/cleancloud.js";
    script.onload = () => {
      if (window.CleanCloudWebApp) {
        // 🚀 Initialize with theme options
        window.CleanCloudWebApp("#myStoreContainer", 26245, {
          width: "100vw",
          height: "100vh",
          welcomeMessage: true,
          enableAppStoreBadges: true,
          showAppStoreBadgesOnDesktop: true,
          googlePlayURL:
            "https://play.google.com/store/apps/details?id=com.cleancloudapp.cleancloud",
          appStoreURL:
            "https://apps.apple.com/us/app/cleancloud/id1031182499",
          theme: {
            border: { visible: false },
            color: "#00AEFC", // Suddrop blue
            contrast: "#ffffff",
            darker: "#0099dc",
            button: {
              color: "#00AEFC",
              darker: "#0099dc",
              disabled: "#D5ECF7",
              text: "#ffffff",
            },
            order: {
              create: { color: "#5BC46C", darker: "#3eae50" },
              selection: {
                color: "#5BC46C",
                text: "#ffffff",
                darker: "#3eae50",
              },
              status: { progress: "#00AEFC", done: "#5BC46C" },
            },
            auth: {
              color: "#ffffff",
              backgroundColor: "#FFFFFF",
              logo: "default",
            },
            loader: { color: "#ffffff", backgroundColor: "#FFFFFF" },
          },
        });
        console.log("✅ CleanCloud initialized with theme");
      }
    };
    document.body.appendChild(script);

    return () => {
      // Cleanup: remove script + link if needed
      document.body.removeChild(script);
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div
      id="myStoreContainer"
      style={{
        width: "100%",
        height: "100vh",
        margin: 0,
        padding: 0,
        backgroundColor: "#ffffff", // force container white
      }}
    />
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BookingApp />
  </React.StrictMode>
);
