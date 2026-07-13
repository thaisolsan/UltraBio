import { lazy, Suspense } from "react"
import { Route, Switch } from "wouter"
import ProtectedRoute from "@/components/ProtectedRoute"

const Home = lazy(() => import("@/pages/Home"))
const Cadastro = lazy(() => import("@/pages/Cadastro"))
const Checkout = lazy(() => import("@/pages/Checkout"))
const Login = lazy(() => import("@/pages/Login"))
const AdminLogin = lazy(() => import("@/pages/AdminLogin"))
const CriarConta = lazy(() => import("@/pages/CriarConta"))
const Painel = lazy(() => import("@/pages/Painel"))
const Bio = lazy(() => import("@/pages/Bio"))
const Admin = lazy(() => import("@/pages/Admin"))
const NotFound = lazy(() => import("@/pages/NotFound"))

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <p className="text-sm text-neutral-500">Carregando...</p>
    </div>
  )
}

function App() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/cadastro" component={Cadastro} />
        <Route path="/checkout" component={Checkout} />
        <Route path="/login" component={Login} />
        <Route path="/loginadmin" component={AdminLogin} />
        <Route path="/criar-conta" component={CriarConta} />
        <Route path="/bio/:subdominio" component={Bio} />
        <Route path="/painel">
          <ProtectedRoute>
            <Painel />
          </ProtectedRoute>
        </Route>
        <Route path="/admin" component={Admin} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  )
}

export default App
