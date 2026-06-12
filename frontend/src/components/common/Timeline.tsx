import { Timeline as AntTimeline } from 'antd';
import type { TimelineProps } from 'antd';

type TimelineItem = NonNullable<TimelineProps['items']>[number];

export function Timeline({ items }: { items: string[] }) {
  const timelineItems: TimelineItem[] = items.map((text) => ({ children: text }));
  return <AntTimeline items={timelineItems} />;
}
