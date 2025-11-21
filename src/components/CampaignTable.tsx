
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
            env_nm: 'DUMMY_SDC2_E1E2_AZ1_01',
            env_lvl_cd: 'E1',
            avail_zone_cd: 'AZ1',
            vc_nm: 'sddc2llinfvs01.dummy.dummy.com',
            archt_cd: 'standalone',
            last_updated_ts: 'Wed, 06 Aug 2025 11:06:09 GMT',
            os_nm: 'esxi',
            os_ver_no: '8.0u3',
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
                    Environment Name{" "}
                    {sortInfo.columnKey === "env_nm" ? (
                        sortInfo.order === "ascend" ? <ArrowUpOutlined /> : <ArrowDownOutlined />
                    ) : (
                        <>
                            <ArrowUpOutlined />
                            <ArrowDownOutlined />
                        </>
                    )}
                </span>
            ),
            dataIndex: 'env_nm',
            key: 'env_nm',
            fixed: 'left' as const,
            width: 300,
            sorter: (a, b) => a.env_nm.localeCompare(b.env_nm),
            sortOrder: sortInfo.columnKey === "env_nm" ? sortInfo.order : null,
        },
        {
            title: (
                <span>
                    Environment Type{" "}
                    {sortInfo.columnKey === "env_lvl_cd" ? (
                        sortInfo.order === "ascend" ? <ArrowUpOutlined /> : <ArrowDownOutlined />
                    ) : (
                        <>
                            <ArrowUpOutlined />
                            <ArrowDownOutlined />
                        </>
                    )}
                </span>
            ),
            dataIndex: 'env_lvl_cd',
            key: 'env_lvl_cd',
            width: 200,
            sorter: (a, b) => a.delivery.localeCompare(b.delivery),
            sortOrder: sortInfo.columnKey === "env_lvl_cd" ? sortInfo.order : null,
            render: (record) => (
                <div className="deliveryTextContainer"><span className={record === "Active" ? "activeGreenDot" : (record === "Off" ? "" : "draftGreenDot")} />{record}</div>
            )
        },
        {
            title: 'Availability Zone',
            dataIndex: 'avail_zone_cd',
            key: 'avail_zone_cd',
            width: 200,
            // render: (record) => (
            //     <div className="rowRevereseContainer">{record}</div>
            // )
        },
        {
            title: 'vCenter',
            dataIndex: 'vc_nm',
            key: 'vc_nm',
            width: 200,
        },
        {
            title: 'Architecture',
            dataIndex: 'archt_cd',
            key: 'archt_cd',
            width: 200,
        },
        {
            title: 'Last Updated',
            dataIndex: 'last_updated_ts',
            key: 'last_updated_ts',
            width: 200,
        },
        {
            title: 'OS Name',
            dataIndex: 'os_nm',
            key: 'os_nm',
            width: 200,
        },
        {
            title: 'OS Version',
            dataIndex: 'os_ver_no',
            key: 'os_ver_no',
            width: 200,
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
