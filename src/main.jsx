import React from "react";
import { createRoot } from "react-dom/client";
import {
  Server, Cloud, Box, Activity, Database,
  Cpu, HardDrive, Network, ShieldCheck
} from "lucide-react";
import "./style.css";

function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <Cloud size={27} />
          <span>CloudSphere</span>
        </div>

        <p className="menu-label">PLATFORM</p>
        <div className="nav active"><Activity size={18}/> Overview</div>
        <div className="nav"><Server size={18}/> Infrastructure</div>
        <div className="nav"><Box size={18}/> Containers</div>
        <div className="nav"><Database size={18}/> Storage</div>
        <div className="nav"><Network size={18}/> Networking</div>

        <div className="sidebar-bottom">
          <ShieldCheck size={18}/>
          <span>Infrastructure Console</span>
        </div>
      </aside>

      <main className="main">
        <header>
          <div>
            <p className="eyebrow">INFRASTRUCTURE MANAGEMENT</p>
            <h1>Cloud Overview</h1>
            <p className="subtitle">
              Monitor and manage your hybrid cloud environment.
            </p>
          </div>
          <div className="environment">
            <span className="dot"></span>
            Private Cloud
          </div>
        </header>

        <section className="welcome">
          <div>
            <p className="eyebrow light">YOUR INFRASTRUCTURE</p>
            <h2>Welcome to your Cloud Platform</h2>
            <p>
              A centralized platform for managing private and public
              cloud infrastructure.
            </p>
          </div>
          <Cloud size={75} strokeWidth={1.2}/>
        </section>

        <h3>Infrastructure Environments</h3>

        <section className="cards">
          <div className="card">
            <div className="card-icon green"><Server/></div>
            <p className="card-label">PRIVATE CLOUD</p>
            <h2>Ubuntu Server</h2>
            <span className="status"><i/> Infrastructure configured</span>
            <p className="description">
              VirtualBox-based private infrastructure.
            </p>
          </div>

          <div className="card">
            <div className="card-icon blue"><Cloud/></div>
            <p className="card-label">PUBLIC CLOUD</p>
            <h2>AWS EC2</h2>
            <span className="pending">Integration pending</span>
            <p className="description">
              External cloud compute environment.
            </p>
          </div>
        </section>

        <h3>Platform Components</h3>

        <section className="components">
          <div><Cpu/><span><b>Compute</b><small>Server resources</small></span></div>
          <div><Box/><span><b>Containers</b><small>Docker deployment</small></span></div>
          <div><Database/><span><b>Database</b><small>MySQL integration pending</small></span></div>
          <div><Activity/><span><b>Monitoring</b><small>Live metrics pending</small></span></div>
          <div><Network/><span><b>Networking</b><small>Network management</small></span></div>
          <div><HardDrive/><span><b>Storage</b><small>Infrastructure storage</small></span></div>
        </section>

        <footer>
          Hybrid Cloud Infrastructure Provisioning and Deployment Platform
          <span>Version 1.0.0</span>
        </footer>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
