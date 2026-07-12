export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">
          Settings
        </h1>

        <p className="mt-2 text-zinc-400">
          Manage your application preferences and account settings.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="text-xl font-semibold text-white">
            Profile
          </h2>

          <p className="mt-2 text-zinc-400">
            Fleet Manager
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="text-xl font-semibold text-white">
            Notifications
          </h2>

          <p className="mt-2 text-zinc-400">
            Email & in-app notifications enabled.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="text-xl font-semibold text-white">
            Theme
          </h2>

          <p className="mt-2 text-zinc-400">
            Dark Mode
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="text-xl font-semibold text-white">
            Version
          </h2>

          <p className="mt-2 text-zinc-400">
            TransitOps v1.0
          </p>
        </div>
      </div>
    </div>
  );
}