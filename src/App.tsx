import { Route, Switch } from "wouter"
import Home from "@/pages/Home"
import Cadastro from "@/pages/Cadastro"
import Checkout from "@/pages/Checkout"
import NotFound from "@/pages/NotFound"

function App() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/cadastro" component={Cadastro} />
      <Route path="/checkout" component={Checkout} />
      <Route component={NotFound} />
    </Switch>
  )
}

export default App
