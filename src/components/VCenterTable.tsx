
import { useState } from "react";
import { Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
import "../styles/components/CampaignTable.css";
import { Switch } from 'antd';

const VCenterTable = () => {
    const [sortInfo, setSortInfo] = useState({ columnKey: "", order: null });

    const dataSource = [
        {
            key: '1',
            offOn: true,
            nm: 'Cluster 1'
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
                    Name{" "}
                    {sortInfo.columnKey === "nm" ? (
                        sortInfo.order === "ascend" ? <ArrowUpOutlined /> : <ArrowDownOutlined />
                    ) : (
                        <>
                            <ArrowUpOutlined />
                            <ArrowDownOutlined />
                        </>
                    )}
                </span>
            ),
            dataIndex: 'nm',
            key: 'nm',
            fixed: 'left' as const,
            width: 300,
            sorter: (a, b) => a.env_nm.localeCompare(b.env_nm),
            sortOrder: sortInfo.columnKey === "nm" ? sortInfo.order : null,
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

export default VCenterTable;
