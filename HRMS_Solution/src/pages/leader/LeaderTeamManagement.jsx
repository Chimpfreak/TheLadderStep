import { useEffect, useState } from "react";
import HeaderSection from "../../components/HeaderSection";
import { getTeam_Leader, getMembers_Leader, updateTeam, addMember, removeMember, getTeams } from "../../http";
import { toast } from "react-toastify";

const LeaderTeamManagement = () => {
  const [team, setTeam] = useState(null);
  const [members, setMembers] = useState([]);
  const [allTeams, setAllTeams] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [teamInfo, setTeamInfo] = useState({ name: "", description: "", image: "" });
  const [newMemberId, setNewMemberId] = useState("");
  const [filter, setFilter] = useState("");

  useEffect(() => {
    fetchTeam();
    fetchMembers();
    fetchAllTeams();
  }, []);

  const fetchTeam = async () => {
    const res = await getTeam_Leader();
    if (res.success) {
      setTeam(res.data);
      setTeamInfo({ name: res.data.name, description: res.data.description, image: res.data.image });
    }
  };

  const fetchMembers = async () => {
    const res = await getMembers_Leader();
    if (res.success) setMembers(res.data);
  };

  const fetchAllTeams = async () => {
    const res = await getTeams();
    if (res.success) setAllTeams(res.data);
  };

  const handleUpdateTeam = async () => {
    const res = await updateTeam(team.id, teamInfo);
    if (res.success) {
      toast.success("Team updated");
      setEditMode(false);
      fetchTeam();
    }
  };

  const handleAddMember = async () => {
    if (!newMemberId) return toast.error("Enter member ID");
    const res = await addMember(newMemberId);
    if (res.success) {
      toast.success("Member added");
      setNewMemberId("");
      fetchMembers();
    }
  };

  const handleRemoveMember = async (memberId) => {
    const res = await removeMember(team.id, memberId);
    if (res.success) {
      toast.success("Member removed");
      fetchMembers();
    }
  };

  const filteredTeams = allTeams.filter(t => t.name.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="main-content">
      <section className="section">
        <HeaderSection title="My Team Management" />
        {team && (
          <div className="card mb-4">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h4>Team: {team.name}</h4>
              <button className="btn btn-primary" onClick={() => setEditMode(!editMode)}>
                {editMode ? "Cancel" : "Edit Team Info"}
              </button>
            </div>
            <div className="card-body">
              {editMode ? (
                <div>
                  <input className="form-control mb-2" placeholder="Name" value={teamInfo.name} onChange={e => setTeamInfo({ ...teamInfo, name: e.target.value })} />
                  <input className="form-control mb-2" placeholder="Description" value={teamInfo.description} onChange={e => setTeamInfo({ ...teamInfo, description: e.target.value })} />
                  <input className="form-control mb-2" placeholder="Image URL" value={teamInfo.image} onChange={e => setTeamInfo({ ...teamInfo, image: e.target.value })} />
                  <button className="btn btn-success" onClick={handleUpdateTeam}>Save</button>
                </div>
              ) : (
                <div>
                  <p><b>Description:</b> {team.description}</p>
                  <img src={team.image} alt="Team" style={{ maxWidth: 120 }} />
                </div>
              )}
            </div>
          </div>
        )}
        <div className="card mb-4">
          <div className="card-header">
            <h5>Team Members</h5>
          </div>
          <div className="card-body">
            <div className="input-group mb-3">
              <input className="form-control" placeholder="New Member ID" value={newMemberId} onChange={e => setNewMemberId(e.target.value)} />
              <button className="btn btn-primary" onClick={handleAddMember}>Add Member</button>
            </div>
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {members.map(m => (
                  <tr key={m.id}>
                    <td>{m.name}</td>
                    <td>{m.email}</td>
                    <td><button className="btn btn-danger btn-sm" onClick={() => handleRemoveMember(m.id)}>Remove</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h5>All Teams</h5>
            <input className="form-control w-25" placeholder="Filter by name" value={filter} onChange={e => setFilter(e.target.value)} />
          </div>
          <div className="card-body">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Leader</th>
                </tr>
              </thead>
              <tbody>
                {filteredTeams.map(t => (
                  <tr key={t.id}>
                    <td>{t.name}</td>
                    <td>{t.description}</td>
                    <td>{t.status}</td>
                    <td>{t.leader && t.leader.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LeaderTeamManagement;
