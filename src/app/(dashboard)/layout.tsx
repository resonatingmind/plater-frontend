export default function OwnerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-slate-900 text-white p-4 hidden md:block">
        <h1 className="text-2xl font-bold mb-8">DineFlow Admin</h1>
        <nav className="space-y-2">
          <div className="p-2 hover:bg-slate-800 rounded cursor-pointer">Dashboard</div>
          <div className="p-2 hover:bg-slate-800 rounded cursor-pointer">Orders</div>
          <div className="p-2 hover:bg-slate-800 rounded cursor-pointer">Kitchen</div>
          <div className="p-2 hover:bg-slate-800 rounded cursor-pointer">Tables</div>
          <div className="p-2 hover:bg-slate-800 rounded cursor-pointer">Menu</div>
        </nav>
      </aside>
      <main className="flex-1 flex flex-col">
        <header className="bg-white shadow-sm p-4 flex justify-between items-center md:hidden">
           <h1 className="text-xl font-bold">Admin</h1>
        </header>
        <div className="p-6 flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
