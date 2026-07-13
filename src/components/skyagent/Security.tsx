import { ShieldCheck, Users } from "lucide-react"

export default function Security() {
  return (
    <section className="px-4 py-24 font-geist sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-medium tracking-tight text-neutral-900 sm:text-4xl">
            Built for Secure Growth
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-500">
            Where advanced security meets seamless scalability — designed to
            protect your data and empower your growth.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-8">
            <div className="flex h-32 items-center justify-center">
              <ShieldCheck className="h-16 w-16 text-blue-600" />
            </div>
            <h3 className="mt-6 font-medium text-neutral-900">
              Advanced Task Security
            </h3>
            <p className="mt-2 text-sm text-neutral-500">
              Safeguard your tasks with state-of-art encryption and secure access
              to your workflow data.
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-neutral-950 p-8 text-white">
            <div className="flex h-32 items-center justify-center">
              <Users className="h-16 w-16 text-blue-400" />
            </div>
            <h3 className="mt-6 font-medium">Scalable for Teams</h3>
            <p className="mt-2 text-sm text-neutral-400">
              Grow with your team. Track tasks across multiple workspaces and let
              team members collaborate seamlessly.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
