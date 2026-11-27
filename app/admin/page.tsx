import type { Metadata } from 'next';
import AdminDashboardClient from '@/components/admin/AdminDashboardClient';
import { getPortfolioData } from '@/lib/data-service';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'ایڈمن ڈیش بورڈ | حاجی افتخار حسین باؤ',
  description: 'پروفائل، فلاحی منصوبوں اور میڈیا گیلری کا انتظام۔',
};

export default async function AdminPage() {
  const initialData = await getPortfolioData();
  return <AdminDashboardClient initialData={initialData} />;
}
