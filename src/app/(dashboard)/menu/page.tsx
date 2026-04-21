import { Metadata } from 'next';
import MenuManagementUI from '@/components/menu/MenuManagementUI';

export const metadata: Metadata = {
  title: 'Menu Management | Plater',
  description: 'Manage your restaurant menu categories and items.',
};

export default function MenuPage() {
  return (
    <div className="w-full pb-12 md:pb-0">
      <MenuManagementUI />
    </div>
  );
}
