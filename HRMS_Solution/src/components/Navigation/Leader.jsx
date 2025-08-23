import { NavLink, useHistory } from "react-router-dom";
import { dLogout } from "../../http";
import { useDispatch } from "react-redux";
import { setAuth } from "../../store/auth-slice";

const Leader = () => {
  const dispatch = useDispatch();
  const history = useHistory();
  const logout = async () => {
    await dLogout();
    dispatch(setAuth(null));
    history.push('/login');
  };
  return (
    <ul className="sidebar-menu">
      <li><NavLink className="nav-link" to="/leader/team-management"><i className="fas fa-tachometer-alt"></i> <span>Leader Dashboard</span></NavLink></li>
      <li><NavLink className="nav-link" to="/members"><i className="fas fa-users"></i> <span>Members</span></NavLink></li>
      <li><NavLink className="nav-link" to="/leader/team-management"><i className="fas fa-user-shield"></i> <span>Manage Team</span></NavLink></li>
      <li><NavLink className="nav-link" to="/userAttendance"><i className="fas fa-user"></i> <span>Attendance</span></NavLink></li>
      <li><NavLink className="nav-link" to="/applyforleave"><i className="fas fa-pen"></i> <span>Apply For Leave</span></NavLink></li>
      <li><NavLink className="nav-link" to="/userLeaveApplications"><i className="fas fa-book"></i> <span>Leave Applications</span></NavLink></li>
      <li><NavLink className="nav-link" to="/userSalary"><i className="fas fa-piggy-bank"></i> <span>Salary</span></NavLink></li>
      <li className="menu-header">Settings</li>
      <li><NavLink className="nav-link" to="/contact"><i className="fab fa-teamspeak"></i> <span>Contact</span></NavLink></li>
      <li><NavLink className="nav-link" to="/about"><i className="fas fa-info-circle"></i> <span>About</span></NavLink></li>
      <li><button onClick={logout} className="nav-link btn btn-link" style={{textAlign:'left'}}><i className="fas fa-sign-out-alt"></i> <span>Logout</span></button></li>
    </ul>
  );
};

export default Leader;