import { DispatchStatus, type DispatchOrder } from '../types';

const STATUS_LABELS: Record<DispatchStatus, string> = {
  [DispatchStatus.Pending]: '待指派',
  [DispatchStatus.Assigned]: '已指派',
  [DispatchStatus.InProgress]: '运输中',
  [DispatchStatus.Completed]: '已完成',
  [DispatchStatus.Cancelled]: '已取消'
};

const NEXT_STATUS_LABELS: Partial<Record<DispatchStatus, string>> = {
  [DispatchStatus.Pending]: '指派',
  [DispatchStatus.Assigned]: '开始运输',
  [DispatchStatus.InProgress]: '完成运输'
};

export function useDispatch() {
  const canAdvance = (order: DispatchOrder): boolean =>
    order.status === DispatchStatus.Pending ||
    order.status === DispatchStatus.Assigned ||
    order.status === DispatchStatus.InProgress;

  const nextStatus = (order: DispatchOrder): DispatchStatus | null => {
    switch (order.status) {
      case DispatchStatus.Pending: return DispatchStatus.Assigned;
      case DispatchStatus.Assigned: return DispatchStatus.InProgress;
      case DispatchStatus.InProgress: return DispatchStatus.Completed;
      default: return null;
    }
  };

  const getStatusLabel = (status: DispatchStatus): string => STATUS_LABELS[status] || status;
  const getNextStatusLabel = (order: DispatchOrder): string => {
    const next = nextStatus(order);
    return next ? NEXT_STATUS_LABELS[next] || '' : '';
  };

  return { canAdvance, nextStatus, getStatusLabel, getNextStatusLabel };
}
