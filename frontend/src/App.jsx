import { Routes, Route } from "react-router-dom"
import Layout from "./Layout"
import Dashboard from "./Pages/Dashboard"
import DataIngestion from "./Pages/DataIngestion"
import AgentMonitor from "./Pages/AgentMonitor"
import ReviewQueue from "./Pages/ReviewQueue"
import AuditLedger from "./Pages/AuditLedger"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="DataIngestion" element={<DataIngestion />} />
        <Route path="AgentMonitor" element={<AgentMonitor />} />
        <Route path="ReviewQueue" element={<ReviewQueue />} />
        <Route path="AuditLedger" element={<AuditLedger />} />
        {/* <Route path="MyPosts" element={<MyPosts />} /> */}

      </Route>
    </Routes>
    
  )
}Dashboard

export default App