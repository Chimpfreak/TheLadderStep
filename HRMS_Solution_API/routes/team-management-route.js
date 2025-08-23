const express = require('express');
const router = express.Router();
const asyncMiddleware = require('../middlewares/async-middleware');
const teamController = require('../controllers/team-controller');
const leaderController = require('../controllers/leader-controller');
const adminController = require('../controllers/admin-controller');
const authMiddleware = require('../middlewares/auth-middleware');

// Admin: Assign or change a team's leader
router.patch('/admin/team/:id/leader', authMiddleware.isAdmin, asyncMiddleware(adminController.assignTeamLeader));

// Admin: Remove a leader from a team
router.patch('/admin/team/:id/remove-leader', authMiddleware.isAdmin, asyncMiddleware(adminController.removeTeamLeader));

// Leader: Update team info
router.patch('/leader/team', authMiddleware.isLeader, asyncMiddleware(leaderController.updateTeamInfo));

// Leader: Add/remove team members
router.post('/leader/team/members', authMiddleware.isLeader, asyncMiddleware(leaderController.addTeamMember));
router.delete('/leader/team/members/:memberId', authMiddleware.isLeader, asyncMiddleware(leaderController.removeTeamMember));

// Team CRUD (admin only)
router.post('/admin/team', authMiddleware.isAdmin, asyncMiddleware(adminController.createTeam));
router.delete('/admin/team/:id', authMiddleware.isAdmin, asyncMiddleware(adminController.deleteTeam));

// List all teams, filter by leader
router.get('/teams', asyncMiddleware(teamController.getTeams));
router.get('/teams/leader/:leaderId', asyncMiddleware(teamController.getTeamsByLeader));

module.exports = router;
