
import { useState } from "react";
import { Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
import "../styles/components/CampaignTable.css";
import { Switch } from 'antd';

const CampaignTable = () => {
    const [sortInfo, setSortInfo] = useState({ columnKey: "", order: null });

    const dataSource = [
        {
            key: '1',
            offOn: true,
            server: 'Server A',
            delivery: 'Active',
            cpuInformation: '4vCPU',
            Status: 'Working',
            runTime: '1hr 40mins',
        },
    ];

    const rowSelection = {
        onChange: (selectedRowKeys: React.Key[], selectedRows: any[]) => {
            console.log('Selected row keys:', selectedRowKeys);
            console.log('Selected rows:', selectedRows);
        },
    };

    const handleChange = (pagination: any, filters: any, sorter: any) => {
        setSortInfo(sorter);
    };

    const [tableData, setData] = useState(dataSource);
    const handleSwitchChange = (value: boolean, key: string) => {
        const newData = tableData.map(item =>
            item.key === key ? { ...item, offOn: value } : item
        );
        setData(newData);
    };
    const columns: ColumnsType<any> = [
        {
            title: (
                <span>
                    Off/On{" "}
                    {sortInfo.columnKey === "offOn" ? (
                        sortInfo.order === "ascend" ? <ArrowUpOutlined /> : <ArrowDownOutlined />
                    ) : (
                        <>
                            <ArrowUpOutlined />
                            <ArrowDownOutlined />
                        </>
                    )}
                </span>
            ),
            dataIndex: 'offOn',
            key: 'offOn',
            fixed: 'left' as const,
            width: 90,
            sorter: (a, b) => Number(a.offOn) - Number(b.offOn),
            sortOrder: sortInfo.columnKey === "offOn" ? sortInfo.order : null,
            render: (checked: boolean, record) => (
                <Switch checked={checked} onChange={(val) => handleSwitchChange(val, record.key)} />
            )
        },
        {
            title: (
                <span>
                    Server{" "}
                    {sortInfo.columnKey === "server" ? (
                        sortInfo.order === "ascend" ? <ArrowUpOutlined /> : <ArrowDownOutlined />
                    ) : (
                        <>
                            <ArrowUpOutlined />
                            <ArrowDownOutlined />
                        </>
                    )}
                </span>
            ),
            dataIndex: 'server',
            key: 'server',
            fixed: 'left' as const,
            width: 300,
            sorter: (a, b) => a.server.localeCompare(b.server),
            sortOrder: sortInfo.columnKey === "server" ? sortInfo.order : null,
            render: (record) => (
                <div className="campaignName">
                    <div className="campaignNameTitle">{record} <div className="pencilEdit"></div></div>
                    <div className="campaignNameOptions">
                        <div className="campaignNameOption"><div className="viewChart"></div>View charts</div>
                        <div className="campaignNameOption"><div className="pencilEdit"></div>Edit</div>
                        <div className="campaignNameOption"><div className="duplicateIcon"></div>Duplicate</div>
                        <div className="campaignNameOption"><div className="compareIcon"></div></div>
                        <div className="campaignNameOption"><div className="threeDots"></div></div>
                    </div>
                </div>
            )
        },
        {
            title: (
                <span>
                    Delivery{" "}
                    {sortInfo.columnKey === "delivery" ? (
                        sortInfo.order === "ascend" ? <ArrowUpOutlined /> : <ArrowDownOutlined />
                    ) : (
                        <>
                            <ArrowUpOutlined />
                            <ArrowDownOutlined />
                        </>
                    )}
                </span>
            ),
            dataIndex: 'delivery',
            key: 'delivery',
            width: 200,
            sorter: (a, b) => a.delivery.localeCompare(b.delivery),
            sortOrder: sortInfo.columnKey === "delivery" ? sortInfo.order : null,
            render: (record) => (
                <div className="deliveryTextContainer"><span className={record === "Active" ? "activeGreenDot" : (record === "Off" ? "" : "draftGreenDot")} />{record}</div>
            )
        },
        {
            title: 'CPU Information',
            dataIndex: 'cpuInformation',
            key: 'cpuInformation',
            width: 200,
            render: (record) => (
                <div className="rowRevereseContainer">{record}</div>
            )
        },
        {
            title: 'Run Time',
            dataIndex: 'runTime',
            key: 'runTime',
            width: 200,
        },
        {
            title: (
                <span>
                    Status{" "}
                    {sortInfo.columnKey === "Status" ? (
                        sortInfo.order === "ascend" ? <ArrowUpOutlined /> : <ArrowDownOutlined />
                    ) : (
                        <>
                            <ArrowUpOutlined />
                            <ArrowDownOutlined />
                        </>
                    )}
                </span>
            ),
            dataIndex: 'Status',
            key: 'Status',
            width: 200,
            sorter: (a, b) => Number(a.Status) - Number(b.Status),
            sortOrder: sortInfo.columnKey === "Status" ? sortInfo.order : null,
            render: (record) => (
                <div className="rowRevereseContainer">
                    <div className="rightAlignedText">
                        <div>{record}</div>
                        <div className="helpTextHighlight">Information about Server Status</div>
                    </div>
                </div>
            )
        },
    ];


    return (
        <>
            <div className="availableCampaignRecordOption">
                <div>
                <div className="draftBtnContainerGlobal marginLeft8"><div className="duplicateIcon inactiveIconOption"></div><span className="draftTitleHeaderGlobal inactiveOption">Duplicate</span></div>
                <div className="draftBtnContainerGlobal marginLeft8"><div className="pencilEdit"></div><span className="draftTitleHeaderGlobal inactiveOption">Edit</span></div>
                <div className="draftBtnContainerGlobal marginLeft8"><div className="abTestIcon"></div><span className="draftTitleHeaderGlobal">A/B test</span></div>
                <div className="draftBtnContainerGlobal marginLeft8 noBorder"><span className="draftTitleHeaderGlobal">More</span><div className="moreOptionIcon"></div></div>
                </div>
                <div>
                <div className="draftBtnContainerGlobal marginLeft8"><div className="colPerformanceOptionIcon"></div><span className="draftTitleHeaderGlobal">Columns: Performance</span><div className="moreOptionIcon"></div></div>
                <div className="draftBtnContainerGlobal marginLeft8"><div className="breakdownOptionIcon"></div><span className="draftTitleHeaderGlobal">Breakdown</span><div className="moreOptionIcon"></div></div>
                <div className="draftBtnContainerGlobal marginLeft8"><div className="reportOptionIcon"></div><span className="draftTitleHeaderGlobal">Reports</span><div className="moreOptionIcon"></div></div>
                <div className="draftBtnContainerGlobal marginLeft8"><div className="exportOptionIcon"></div><span className="draftTitleHeaderGlobal">Exports</span><div className="moreOptionIcon"></div></div>
                <div className="draftBtnContainerGlobal marginLeft8"><div className="chartOptionIcon"></div><span className="draftTitleHeaderGlobal">Charts</span></div>
                </div>
            </div>
            <Table dataSource={tableData} columns={columns} scroll={{ x: 1500 }}
                rowSelection={rowSelection}
                onChange={handleChange} />
        </>
    );
};

export default CampaignTable;
