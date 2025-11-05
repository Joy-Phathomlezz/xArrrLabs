
import Layout from "./components/Layout"
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Account from "./pages/Account";
import Assignments from "./pages/Assignments";
import Projects from "./pages/Projects";  
import Dashboard from "./components/Dashboard";
import Labs from "./pages/Labs/Labs";
import LinuxLabs from "./pages/Labs/Linux_lab/linuxlabs";
import IptablesLab from "./pages/Labs/Linux_lab/IPtables_lab";

function App() {

  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Layout/>} >
          <Route index element={<Dashboard />} />
           <Route path="labs" element={<Labs />} />
          <Route path="labs/linux" element={<LinuxLabs />} />
          <Route path="labs/linux/ip-tables" element={<IptablesLab />} />
          <Route path="projects" element={<Projects />} />
          <Route path="assignments" element={<Assignments />} />
          <Route path="account" element={<Account />} />
        </Route>
      </Routes>
    </Router>
    </>
  )
}

export default App
