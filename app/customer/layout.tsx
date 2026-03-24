export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm p-4 sticky top-0 z-10">
        <h1 className="text-xl font-bold text-orange-600">DineFlow</h1>
      </header>
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
      <footer className="bg-white border-t p-4 flex justify-around text-xs text-gray-500">
        <div className="cursor-pointer hover:text-orange-600">Menu</div>
        <div className="cursor-pointer hover:text-orange-600">Cart</div>
        <div className="cursor-pointer hover:text-orange-600">Orders</div>
      </footer>
    </div>
  );
}