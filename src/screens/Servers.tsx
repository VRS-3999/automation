import { useState } from "react";
import HeaderDisplay from "../components/HeaderDisplay";
import AvailableFilter from "../components/AvailableFilter";
import CampaignTable from "../components/CampaignTable";
import VCenterTable from "../components/VCenterTable";
import ServerTable from "../components/ServerTable";
import { Layout } from "antd";


const { Header } = Layout;
const Servers = () => {
    const [selectedTable, setSelectedTable] = useState("campaign"); 
    return(
        <>
            <Header className="Header" >
                <HeaderDisplay />
            </Header>
            <div className="manageColorCode">
                <AvailableFilter onChangeTable={setSelectedTable} />

                {/* Conditionally show the selected table */}
                {selectedTable === "campaign" && <CampaignTable />}
                {selectedTable === "vcenter" && <VCenterTable />}
                {selectedTable === "server" && <ServerTable />}
            </div>
        </>
    )
}

export default Servers;