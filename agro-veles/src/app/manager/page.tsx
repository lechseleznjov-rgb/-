import { Header } from '@/components/shared';
import { ManagerDashboard } from '@/components/manager/ManagerDashboard';

export default function ManagerPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="app-shell py-6 pb-20">
        <ManagerDashboard />
      </main>
    </div>
  );
}
