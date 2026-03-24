import { CustomerLogin } from '@/features/customer-auth/components/CustomerLogin';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <CustomerLogin />
    </div>
  );
}