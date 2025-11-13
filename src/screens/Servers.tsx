import HeaderDisplay from "../components/HeaderDisplay";
import AvailableFilter from "../components/AvailableFilter";
import CampaignTable from "../components/CampaignTable";
import { Layout } from "antd";

const { Header } = Layout;
const Servers = () => {
    return(
        <>
            <Header className="Header" >
                <HeaderDisplay />
            </Header>
            <div className="manageColorCode">
                <AvailableFilter />
                <CampaignTable />
            </div>
        </>
    )
}

export default Servers;