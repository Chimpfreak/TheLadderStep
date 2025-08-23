const Team = require('../models/team-model');
const User = require('../models/user-model');
const ErrorHandler = require('../utils/error-handler');
const TeamDto = require('../dtos/team-dto');

class AdminController {
  // Assign or change a team's leader
  async assignTeamLeader(req, res, next) {
    const { id } = req.params; // team id
    const { leaderId } = req.body;
    if (!id || !leaderId) return next(ErrorHandler.badRequest('Team id and leaderId required'));
    const team = await Team.findById(id);
    if (!team) return next(ErrorHandler.notFound('Team not found'));
    const leader = await User.findById(leaderId);
    if (!leader || leader.type !== 'leader') return next(ErrorHandler.notFound('Leader not found'));
    team.leader = leaderId;
    await team.save();
    leader.team = team._id;
    await leader.save();
    res.json({ success: true, message: 'Leader assigned to team', data: new TeamDto(team) });
  }

  // Remove a leader from a team
  async removeTeamLeader(req, res, next) {
    const { id } = req.params; // team id
    const team = await Team.findById(id);
    if (!team) return next(ErrorHandler.notFound('Team not found'));
    if (!team.leader) return next(ErrorHandler.badRequest('No leader assigned'));
    const leader = await User.findById(team.leader);
    if (leader) {
      leader.team = undefined;
      await leader.save();
    }
    team.leader = undefined;
    await team.save();
    res.json({ success: true, message: 'Leader removed from team', data: new TeamDto(team) });
  }

  // Create a new team
  async createTeam(req, res, next) {
    const { name, description, image } = req.body;
    if (!name) return next(ErrorHandler.badRequest('Team name required'));
    const team = await Team.create({ name, description, image });
    res.json({ success: true, message: 'Team created', data: new TeamDto(team) });
  }

  // Delete a team
  async deleteTeam(req, res, next) {
    const { id } = req.params;
    const team = await Team.findByIdAndDelete(id);
    if (!team) return next(ErrorHandler.notFound('Team not found'));
    // Optionally, remove team ref from users
    await User.updateMany({ team: id }, { $unset: { team: '' } });
    res.json({ success: true, message: 'Team deleted' });
  }
}

module.exports = new AdminController();
