import { OrderStatus, PaymentStatus } from '@/types';

interface OrderStatusBadgeProps {
  status: OrderStatus | PaymentStatus | string;
}

const statusConfig: Record<string, { label: string; bg: string; text: string }> = {
  pending: { label: 'Pending', bg: '#FFF8E7', text: '#A07850' },
  confirmed: { label: 'Confirmed', bg: '#E8F5E9', text: '#2E7D32' },
  processing: { label: 'Processing', bg: '#E3F2FD', text: '#1565C0' },
  shipped: { label: 'Shipped', bg: '#EDE7F6', text: '#4527A0' },
  delivered: { label: 'Delivered', bg: '#E8F5E9', text: '#1B5E20' },
  cancelled: { label: 'Cancelled', bg: '#FFEBEE', text: '#B71C1C' },
  refunded: { label: 'Refunded', bg: '#FFF3E0', text: '#E65100' },
  unpaid: { label: 'Unpaid', bg: '#FFEBEE', text: '#C62828' },
  paid: { label: 'Paid', bg: '#E8F5E9', text: '#2E7D32' },
  active: { label: 'Active', bg: '#E8F5E9', text: '#2E7D32' },
  draft: { label: 'Draft', bg: '#F5F5F5', text: '#616161' },
  approved: { label: 'Approved', bg: '#E8F5E9', text: '#2E7D32' },
  rejected: { label: 'Rejected', bg: '#FFEBEE', text: '#C62828' },
  archived: { label: 'Archived', bg: '#F5F5F5', text: '#616161' },
  'pending review': { label: 'Pending Review', bg: '#FFCE99', text: '#562F00' },
};

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const config = statusConfig[status] || { label: status, bg: '#F5F5F5', text: '#616161' };

  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold"
      style={{ backgroundColor: config.bg, color: config.text }}
    >
      {config.label}
    </span>
  );
}
