import React, { useState } from "react";
import { Layout } from "antd";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SideBar from "./components/SideBar";
import "./App.css";
import Servers from "./screens/Servers";


const { Content } = Layout;

const App: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const toggleSidebar = () => setCollapsed(!collapsed);

  const routePath = [
    {
      "path": "/",
      "screen": <Servers />,
      "key": "servers",
      "headerPath": [
        {
          "name": "servers",
          "path": "/"
        }
      ],
    },
  ];

  return (
    <Router basename="/">
      <Layout style={{ height: "100vh" }}>
        {/* Sidebar */}
        <SideBar collapsed={collapsed} toggleSidebar={toggleSidebar} />

        {/* Main Content */}
        <Layout className="LayoutBoard" style={{ marginLeft: collapsed ? 0 : 0 }}>

          {/* Page Content */}
          <Content style={{ padding: 20, background: "#fff", overflow: "hidden" }}>
            <Routes>
              {routePath.map((route) =>
                <Route path={route.path} element={route.screen} />
              )}
            </Routes>
          </Content>
        </Layout>
      </Layout>
    </Router>
  );
};

export default App;
