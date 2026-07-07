import TopBar from '../components/TopBar';
import Sidebar from '../components/Sidebar';
import MainArea from '../components/MainArea';
import QueueDrawer from '../components/QueueDrawer';
import PlayerOverlay from '../components/PlayerOverlay';

export default function DashboardApp() {
  return (
    <div className="app-layout" style={{ background: 'var(--bg-primary)' }}>
      <TopBar />
      <div className="main-container">
        <Sidebar />
        <MainArea />
      </div>
      <QueueDrawer />
      <PlayerOverlay />
    </div>
  );
}
