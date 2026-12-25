import BackButton from '@/components/BackButton';
import MessagesDashboard from '@/components/messages/MessagesDashboard';

export default function Messages() {
  return (
    <div className="flex min-w-0 flex-col gap-3 sm:gap-4 pb-4">
      <BackButton variant="ghost" size="sm" fallback="/student/dashboard" />
      <MessagesDashboard />
    </div>
  );
}
