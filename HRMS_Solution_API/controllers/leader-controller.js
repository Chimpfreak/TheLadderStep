const userService = require('../services/user-service');
const teamService = require('../services/team-service');
const ErrorHandler = require('../utils/error-handler');
const UserDto = require('../dtos/user-dto');
const TeamDto = require('../dtos/team-dto');

class LeaderController{

    // Update team info (name, description, image)
    updateTeamInfo = async (req, res, next) => {
        const leaderId = req.user._id;
        const { name, description, image } = req.body;
        const team = await require('../models/team-model').findOne({ leader: leaderId });
        if (!team) return next(require('../utils/error-handler').notFound('No team found for this leader'));
        if (name) team.name = name;
        if (description) team.description = description;
        if (image) team.image = image;
        await team.save();
        res.json({ success: true, message: 'Team updated', data: new (require('../dtos/team-dto'))(team) });
    }

    // Add a member to the team
    addTeamMember = async (req, res, next) => {
        const leaderId = req.user._id;
        const { memberId } = req.body;
        if (!memberId) return next(require('../utils/error-handler').badRequest('memberId required'));
        const team = await require('../models/team-model').findOne({ leader: leaderId });
        if (!team) return next(require('../utils/error-handler').notFound('No team found for this leader'));
        const user = await require('../models/user-model').findById(memberId);
        if (!user) return next(require('../utils/error-handler').notFound('User not found'));
        user.team = team._id;
        await user.save();
        res.json({ success: true, message: 'Member added to team' });
    }

    // Remove a member from the team
    removeTeamMember = async (req, res, next) => {
        const leaderId = req.user._id;
        const { memberId } = req.params;
        if (!memberId) return next(require('../utils/error-handler').badRequest('memberId required'));
        const team = await require('../models/team-model').findOne({ leader: leaderId });
        if (!team) return next(require('../utils/error-handler').notFound('No team found for this leader'));
        const user = await require('../models/user-model').findById(memberId);
        if (!user || String(user.team) !== String(team._id)) return next(require('../utils/error-handler').notFound('User not in your team'));
        user.team = undefined;
        await user.save();
        res.json({ success: true, message: 'Member removed from team' });
    }

    getTeamMembers = async (req,res,next) =>
    {
        const team = await teamService.findTeam({leader:req.user._id});
        if(!team) return next(ErrorHandler.notFound('You are not leading any team'));
        const members = await userService.findUsers({team:team._id});
        if(!members || members.length<1) return next(ErrorHandler.notFound('We could not find any members in your team'));
        const data = members.map((o)=>new UserDto(o));
        res.json({success:true,message:'Members Found',data});
    }

    getTeam = async (req,res,next) =>
    {
        const team = await teamService.findTeam({leader:req.user._id});
        if(!team) return next(ErrorHandler.notFound('You are not leading any team'));
        const data = new TeamDto(team);
        res.json({success:true,message:'Team Found',data});
    }

}

module.exports = new LeaderController();