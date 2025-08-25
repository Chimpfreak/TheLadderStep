import { useEffect, useState } from 'react';
import HeaderSection from '../../components/HeaderSection';
import { getTeam_Leader, getMembers_Leader } from '../../http';
import DashboardLeader from '../../components/DashboardLeader';

const LeaderDashboard = () => {
  const [team, setTeam] = useState(null);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const t = await getTeam_Leader();
      if (t.success) setTeam(t.data);
      const m = await getMembers_Leader();
      if (m.success) setMembers(m.data);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="main-content">
      <section className="section">
        <HeaderSection title="Leader Dashboard" />
        <DashboardLeader team={team} members={members} loading={loading} />
      </section>
    </div>
  );
};

export default LeaderDashboard;
