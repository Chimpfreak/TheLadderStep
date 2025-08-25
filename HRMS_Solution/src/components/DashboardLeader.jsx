import React from 'react';

const StatCard = ({ title, value, icon }) => (
    <div className="col-md-3 col-sm-6 mb-3">
        <div className="card card-statistic-1">
            <div className={`card-icon bg-primary`}><i className={`fas ${icon}`}></i></div>
            <div className="card-wrap">
                <div className="card-header"><h4>{title}</h4></div>
                <div className="card-body">{value}</div>
            </div>
        </div>
    </div>
);

const DashboardLeader = ({ team, members, loading }) => {
    const recentMembers = members.slice(0, 5);

    return (
        <div className="main-content">
            <section className="section">
                {loading && <p>Loading...</p>}
                {!loading && (
                    <>
                        <div className="row">
                            <StatCard title="Team" value={team ? team.name : 'No Team'} icon="fa-users" />
                            <StatCard title="Members" value={members.length} icon="fa-user-friends" />
                            <StatCard title="Status" value={team ? team.status : 'N/A'} icon="fa-signal" />
                            <StatCard title="Updated" value={team ? (team.updatedAt ? new Date(team.updatedAt).toLocaleDateString() : '-') : '-'} icon="fa-clock" />
                        </div>
                        <div className="row">
                            <div className="col-lg-6">
                                <div className="card">
                                    <div className="card-header"><h4>Team Snapshot</h4></div>
                                    <div className="card-body">
                                        {team ? (
                                            <>
                                                <p><strong>Name:</strong> {team.name}</p>
                                                <p><strong>Description:</strong> {team.description}</p>
                                                <p><strong>Status:</strong> {team.status}</p>
                                            </>
                                        ) : <p>You are not leading any team.</p>}
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="card">
                                    <div className="card-header"><h4>Recent Members</h4></div>
                                    <div className="card-body p-0">
                                        <table className="table table-striped mb-0">
                                            <thead>
                                                <tr><th>Name</th><th>Email</th></tr>
                                            </thead>
                                            <tbody>
                                                {recentMembers.length > 0 ? recentMembers.map(m => (
                                                    <tr key={m.id}><td>{m.name}</td><td>{m.email}</td></tr>
                                                )) : <tr><td colSpan={2}>No members</td></tr>}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </section>
        </div>
    );
};

export default DashboardLeader;
