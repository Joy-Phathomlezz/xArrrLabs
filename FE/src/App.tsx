
import Layout from "./components/Layout"
import React from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Account from "./pages/Account";
import Assignments from "./pages/Assignments";
import Projects from "./pages/Projects";  
import Dashboard from "./components/Dashboard";
import Labs from "./pages/allXarrLabs";
import LinuxLabs from "./pages-lab/Linux_lab/linuxlabs";
// import BasicCommands1 from "./pages/Labs/Linux_lab/Basic-commands-1";
const LBasicCommands1  = React.lazy(() => import("./pages-lab/Linux_lab/Basic-commands-1"));
import ThankYou from "./pages/ThankYou";
import NotFound from "./pages/NotFound";
import PythonLabs from "./pages-lab/Python_lab/pylabs";

function App() {

  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Layout/>} >
          <Route index element={<Dashboard />} />
           <Route path="labs" element={<Labs />} />
          <Route path="labs/linux" element={<LinuxLabs />} />
          <Route path="labs/python" element={<PythonLabs />} />
          <Route path="labs/linux/basic-commands-1" element={
            <React.Suspense fallback = "Loading...">
              <LBasicCommands1/>
            </React.Suspense>
          } />
          <Route path="projects" element={<Projects />} />
          <Route path="assignments" element={<Assignments />} />
          <Route path="account" element={<Account />} />
          <Route path="thank-you" element={<ThankYou />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
    </>
  )
}

export default App
