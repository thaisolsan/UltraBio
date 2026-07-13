import { Route, Switch } from "wouter"
import SkyAgent from "@/pages/SkyAgent"
import NotFound from "@/pages/NotFound"

function App() {
  return (
    <Switch>
      <Route path="/" component={SkyAgent} />
      <Route component={NotFound} />
    </Switch>
  )
}

export default App
