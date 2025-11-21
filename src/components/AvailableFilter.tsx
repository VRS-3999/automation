import "../styles/components/AvailableFilter.css";
import { Input } from 'antd';

const { Search } = Input;

const onSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const value = (e.target as HTMLInputElement).value;
      console.log('Search value:', value);
      // perform search logic here
    }
  };

interface AvailableFilterProps {
    onChangeTable: (value: string) => void;
}
const AvailableFilter = ({ onChangeTable }: AvailableFilterProps) => {
    return (
        <div>
            <div className="availableFilterContainer">
                <div className="leftFilterContainer">
                    <div className="searchFilterBtnContainer">
                        <div className="searchFilterBtn"></div>
                    </div>
                    <div className="dividerAvailableFilter"></div>
                    <div className="filterBtnContainer activeFilterContainer">
                        <div className="allAdsIconFilter activeIconFilter" />
                        <div className="filterTitle activeFilterTitle">All Servers</div>
                    </div>
                    <div className="filterBtnContainer">
                        <div className="allActiveAdsIconFilter" />
                        <div className="filterTitle">Active Servers</div>
                    </div>
                    <div className="filterBtnContainer">
                        <div className="allHadDeliveryIconFilter" />
                        <div className="filterTitle">Available Servers</div>
                    </div>
                    <div className="filterBtnContainer seeMoreFilterContainer">
                        <div className="seeMoreIconFilter" />
                        <div className="filterTitle">See More</div>
                    </div>
                </div>
                <div className="rightFilterContainer">
                    <div className="draftBtnContainerGlobal marginLeft8">Stop Server</div>
                    <div className="refreshBtnContainerGlobal"><div className="availableFilterSettings"></div></div>
                </div>
            </div>
            <div className="availableCampaignSearchContainer">
                <Search
                    placeholder="Search by name, ID or metrics"
                    allowClear
                    size="middle"
                    onKeyDown={onSearch}
                    className="searchAvailableFilter"
                />
            </div>
            <div className="availableCampaignTabsContainer">
                <div className="tabContainer" onClick={() => onChangeTable("campaign")}><div className="adSetsTab" /><div className="tabTitle">Environments</div></div>
                <div className="tabContainer" onClick={() => onChangeTable("vcenter")}><div className="campaignTab" /><div className="tabTitle">vCenters</div></div>
                <div className="tabContainer" onClick={() => onChangeTable("server")}><div className="adsTab" /><div className="tabTitle activeFilterTitle">Servers</div></div>
            </div>
        </div>
    );
};

export default AvailableFilter;
