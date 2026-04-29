import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./appRoute/AppRoutes";
import { ConfigProvider, theme } from "antd";
import {  useThemeDark } from "./redux/ApiStorage";
import { useEffect } from "react";
import { MessageProvider } from "./utils/UtilMessage";

function App() {
  const [isDark] = useThemeDark();
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      isDark ? "dark" : "light"
    );
  }, [isDark]);

  return (
    <BrowserRouter>
      <ConfigProvider
        theme={{
          token: {
             colorBgElevated: "var(--elevated--secondary)",
          },
         
          algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        }}
      >
      <MessageProvider>
        <AppRoutes />
        </MessageProvider>
      </ConfigProvider>
    </BrowserRouter>
  );
}

export default App;
