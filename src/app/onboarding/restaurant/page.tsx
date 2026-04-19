export default function RestaurantDetailsPage() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Restaurant Details</h1>
      <form className="space-y-4">
        <input type="text" placeholder="Restaurant Name" className="w-full p-2 border rounded" />
        <input type="text" placeholder="Address" className="w-full p-2 border rounded" />
        <button className="bg-slate-900 text-white px-4 py-2 rounded">Save & Next</button>
      </form>
    </div>
  );
}
