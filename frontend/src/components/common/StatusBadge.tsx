import { Tag } from 'antd';

const STATUS_COLORS: Record<string, string> = {
  Available: 'green',
  Completed: 'green',
  '已完成': 'green',
  '可用': 'green',
  OnTrip: 'orange',
  InProgress: 'orange',
  '运输中': 'orange',
  '在途': 'orange',
  Maintenance: 'red',
  '维修中': 'red',
  Assigned: 'blue',
  '已指派': 'blue',
  Pending: 'default',
  '待指派': 'default',
  Retired: 'default',
  Leave: 'default',
  Suspended: 'red',
  Cancelled: 'default'
};

export function StatusBadge({ status }: { status: string }) {
  let color = 'blue';
  for (const [key, value] of Object.entries(STATUS_COLORS)) {
    if (status.includes(key)) {
      color = value;
      break;
    }
  }
  return <Tag color={color}>{status}</Tag>;
}
