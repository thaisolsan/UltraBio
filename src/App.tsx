import { Route, Switch } from "wouter"
import Home from "@/pages/Home"
import SkyAgent from "@/pages/SkyAgent"
import NotFound from "@/pages/NotFound"

function App() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/skyagent" component={SkyAgent} />
      <Route component={NotFound} />
    </Switch>
  )
}

export default App
