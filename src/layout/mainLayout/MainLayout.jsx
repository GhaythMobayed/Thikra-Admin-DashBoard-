import { Drawer, Layout } from "antd";
import React, { useState, useEffect } from "react";
import NavBar from "./components/NavBar";
import { Content } from "antd/es/layout/layout";
import "./MainLayout.scss";
import SideBar from "./components/SideBar";
const MainLayout = (props) => {
  const [collapsed, setCollapsed] = useState(true);
  const { children } = props;
  const toggleCollapsed = () => {
    setCollapsed(!collapsed);
  };

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <Layout>
      {!isMobile ? (
        <SideBar collapsed={false}></SideBar>
      ) : (
        <Drawer
          placement="left"
          open={!collapsed}
          width={240}
          bodyStyle={{ padding: 0 }}
          onClose={() => setCollapsed(true)}
          closable={false}
        >
          <SideBar collapsed={collapsed}></SideBar>
        </Drawer>
      )}
      <Layout className="inner-layout">
        <NavBar collapsed={collapsed} toggleCollapsed={toggleCollapsed} isMobile={isMobile}/>

        <Layout className="layout-content-div">
          <Content className={`main-content`}>{children}</Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
