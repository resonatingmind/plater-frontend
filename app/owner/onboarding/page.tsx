export default function OnboardingPage() {
  return (
    <div className="p-8 max-w-2xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold">Welcome, Owner!</h1>
      <p className="text-gray-600">Let's get your restaurant set up in a few steps.</p>
      <div className="grid gap-4">
        <a href="/onboarding/restaurant-details" className="p-4 border rounded-lg hover:bg-slate-50">1. Restaurant Details</a>
        <a href="/onboarding/tables-setup" className="p-4 border rounded-lg hover:bg-slate-50">2. Tables Setup</a>
        <a href="/onboarding/menu-setup" className="p-4 border rounded-lg hover:bg-slate-50">3. Menu Setup</a>
      </div>
    </div>
  );
}
