import { useEffect, useState } from 'react';
import { Button, Card, Select, Table, message, Space } from 'antd';
import type { TableColumnsType } from 'antd';
import { dispatchApi } from '../api/dispatch';
import type { DispatchOrder } from '../types';
import { DispatchStatus } from '../types';
import { StatusBadge } from '../components/common/StatusBadge';
import { Timeline } from '../components/common/Timeline';
import { PageShell } from './PageShell';
import { useDispatch } from '../hooks/useDispatch';

type StatusFilterValue = 'all' | DispatchStatus;

const statusOptions: { value: StatusFilterValue; label: string }[] = [
  { value: 'all', label: '全部状态' },
  { value: DispatchStatus.Pending, label: '待指派' },
  { value: DispatchStatus.Assigned, label: '已指派' },
  { value: DispatchStatus.InProgress, label: '运输中' },
  { value: DispatchStatus.Completed, label: '已完成' }
];

export function DispatchCenter() {
  const [orders, setOrders] = useState<DispatchOrder[]>([]);
  const [statusFilter, setStatusFilter] = useState<StatusFilterValue>('all');
  const [loading, setLoading] = useState(false);
  const { canAdvance, getNextStatusLabel, getStatusLabel } = useDispatch();

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const data = await dispatchApi.list();
      setOrders(data);
    } catch {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleAdvance = async (order: DispatchOrder) => {
    try {
      const updated = await dispatchApi.advance(order.id);
      setOrders(prev => prev.map(o => o.id === updated.id ? updated : o));
      message.success(`调度单已${getNextStatusLabel(order)}`);
    } catch (e) {
      message.error('操作失败，请重试');
    }
  };

  const filteredOrders = statusFilter === 'all'
    ? orders
    : orders.filter(o => o.status === statusFilter);

  const getAdvanceButton = (order: DispatchOrder) => {
    if (!canAdvance(order)) return null;
    const nextLabel = getNextStatusLabel(order);
    const isInProgress = order.status === DispatchStatus.InProgress;
    const buttonType: 'primary' | 'default' = isInProgress ? 'default' : 'primary';
    return (
      <Button
        type={buttonType}
        size="small"
        onClick={() => handleAdvance(order)}
      >
        {nextLabel}
      </Button>
    );
  };

  const columns: TableColumnsType<DispatchOrder> = [
    { title: '单号', dataIndex: 'orderNo', key: 'orderNo' },
    { title: '路线', key: 'route', render: (_, r) => `${r.origin} → ${r.destination}` },
    { title: '货物', dataIndex: 'cargo', key: 'cargo' },
    { title: '状态', key: 'status', render: (_, r) => <StatusBadge status={getStatusLabel(r.status)} /> },
    { title: '操作', key: 'action', width: 120, render: (_, r) => <Space>{getAdvanceButton(r)}</Space> }
  ];

  return <PageShell title="调度中心">
    <div className="grid grid-2">
      <Card
        title="调度单"
        extra={
          <Space>
            <Select<StatusFilterValue>
              value={statusFilter}
              onChange={setStatusFilter}
              options={statusOptions}
              style={{ width: 140 }}
            />
            <Button type="primary">创建调度单</Button>
          </Space>
        }
      >
        <Table<DispatchOrder>
          rowKey="id"
          dataSource={filteredOrders}
          columns={columns}
          pagination={false}
          loading={loading}
        />
      </Card>
      <Card title="运输时间线">
        <Timeline items={['创建调度单', '指派车辆与司机', '开始运输', '完成运输']} />
      </Card>
    </div>
  </PageShell>;
}
