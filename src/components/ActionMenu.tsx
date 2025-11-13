import "../styles/components/ActionMenu.css";
import type { MenuProps } from 'antd';
import { Dropdown, Space } from 'antd';

const items: MenuProps['items'] = [
    {
        key: 'build',
        label: 'Build',
        extra: 'Ctrl+Shift+B',
    },
    {
        key: 'stop',
        label: 'Stop',
        extra: 'Ctrl+Shift+S',
    },
    {
        key: 'duplicate',
        label: 'Duplicate',
        extra: 'Ctrl+Shift+D',
    },
    {
        key: 'delete',
        label: 'Delete',
        extra: 'Ctrl+Shift+Del',
    },
    {
        type: 'divider',
    },
    {
        key: 'compare',
        label: 'Compare Servers',
    },
    {
        key: 'request',
        label: 'Raise Request',
    },
    {
        type: 'divider',
    },
    {
        key: 'id',
        label: 'ID: 32876387147987439',
        extra: 'copy',
        disabled: true
    },
];

interface ActionMenuProps {
    noBorder?: boolean;
}

const ActionMenu = ({ noBorder = false}: ActionMenuProps) => {
    return (
        <Dropdown menu={{ items }}>
            <a onClick={(e) => e.preventDefault()}>
                <Space>
                    <div className={"actionOptionContainer " +(noBorder ? "noBorderActionOptionContainer": "")}>
                        <div className="actionDots">
                            <i className="dotActionMenu"></i>
                            <i className="dotActionMenu"></i>
                            <i className="dotActionMenu"></i>
                        </div>
                    </div>
                </Space>
            </a>
        </Dropdown>
    );
};

export default ActionMenu;
