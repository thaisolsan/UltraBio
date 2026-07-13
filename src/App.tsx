import { Route, Switch } from "wouter"
import Home from "@/pages/Home"
import Cadastro from "@/pages/Cadastro"
import Checkout from "@/pages/Checkout"
import Login from "@/pages/Login"
import CriarConta from "@/pages/CriarConta"
import Painel from "@/pages/Painel"
import Bio from "@/pages/Bio"
import NotFound from "@/pages/NotFound"
import ProtectedRoute from "@/components/ProtectedRoute"

function App() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/cadastro" component={Cadastro} />
      <Route path="/checkout" component={Checkout} />
      <Route path="/login" component={Login} />
      <Route path="/criar-conta" component={CriarConta} />
      <Route path="/bio/:subdominio" component={Bio} />
      <Route path="/painel">
        <ProtectedRoute>
          <Painel />
        </ProtectedRoute>
      </Route>
      <Route component={NotFound} />
    </Switch>
  )
}

export default App
