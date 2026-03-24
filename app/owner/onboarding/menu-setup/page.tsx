export default function MenuSetupPage() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Menu Setup</h1>
      <form className="space-y-4">
        <input type="text" placeholder="Initial Category (e.g., Starters)" className="w-full p-2 border rounded" />
        <button className="bg-slate-900 text-white px-4 py-2 rounded">Finish Setup</button>
      </form>
    </div>
  );
}
