import type { ReactNode } from "react"
import { Redirect } from "wouter"
import { useAuth } from "@/lib/auth"

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <p className="text-sm text-neutral-500">Carregando...</p>
      </div>
    )
  }

  if (!user) {
    return <Redirect to="/login" />
  }

  return <>{children}</>
}
