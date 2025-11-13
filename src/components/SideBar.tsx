import React from "react";
import { Layout, Menu } from "antd";
import "../styles/components/SideBar.css";
import CompanyLogo from "../assets/company-logo.png";

const { Sider } = Layout;

interface SideBarProps {
    collapsed: boolean;
    toggleSidebar: () => void;
}

const SideBar: React.FC<SideBarProps> = ({ collapsed, toggleSidebar }) => {
    const menuItems = [
        {
            key: "Comapny",
            label: (
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <img alt="img"  src={CompanyLogo} className="CompanyLogo" />
                  <span><b>Automation</b></span>
                </div>
              ),
            icon: collapsed ? <img alt="img"  src={CompanyLogo} className="CompanyLogo" /> : "",
            className: ""
        },
        {
            key: "Notifications",
            label: (
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div className="sideBarLogo notificationsLogo" />
                  <span>Notifications</span>
                </div>
              ),
            icon: collapsed ? <div className="sideBarLogo notificationsLogo" /> : "",
            className: "ComapnyLogo"
        },
        {
            key: "AccountOverview",
            label: (
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div className="sideBarLogo accountOverviewLogo" />
                  <span>Servers Overview</span>
                </div>
              ),
            icon: collapsed ? <div className="sideBarLogo accountOverviewLogo" /> : "",
            className: ""
        },
        {
            key: "Audiences",
            label: (
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div className="sideBarLogo audienceLogo" />
                  <span>Audiences</span>
                </div>
              ),
            icon: collapsed ? <div className="sideBarLogo audienceLogo" /> : "",
            className: ""
        },
    ];

    return (
        <Sider collapsible collapsed={collapsed} width={200} style={{ height: "100vh", backgroundColor: "white" }} onClick={toggleSidebar}>
            <Menu theme="light" mode="inline" className="SideBarMenu" items={menuItems} />
        </Sider>
    );
};

export default SideBar;
