import TravelGroup from '../models/TravelGroup.js';
import Message from '../models/Message.js';

// @desc    Get all travel groups
// @route   GET /api/groups
// @access  Public
export const getGroups = async (req, res) => {
  try {
    // Only show public groups to non-authenticated users
    // Authenticated users can see public groups + private groups they're members of
    let query;
    
    if (!req.user) {
      // Not authenticated - only show public groups with valid status
      query = { 
        privacy: 'public',
        status: { $in: ['open', 'full'] }
      };
      console.log('Fetching public groups only (no auth)');
    } else {
      // Authenticated - show public groups (with status filter) + private groups where user is a member (any status)
      query = {
        $or: [
          { privacy: 'public', status: { $in: ['open', 'full'] } },
          { privacy: 'private', 'currentMembers.user': req.user._id }
        ]
      };
      console.log('Fetching groups for user:', req.user._id);
    }

    console.log('Group query:', JSON.stringify(query));
    
    // Debug: Check all private groups for this user
    if (req.user) {
      const allPrivateGroups = await TravelGroup.find({ 
        privacy: 'private',
        'currentMembers.user': req.user._id 
      });
      console.log('All private groups user is member of:', allPrivateGroups.length);
      allPrivateGroups.forEach(g => {
        console.log(`  Private: ${g.name} | Status: ${g.status} | Member IDs:`, g.currentMembers.map(m => m.user.toString()));
      });
    }
    
    const groups = await TravelGroup.find(query)
      .populate('destination', 'title city country')
      .populate('creator', 'name')
      .populate('currentMembers.user', 'name email')
      .sort({ createdAt: -1 });

    console.log('Found groups:', groups.length);
    // Debug: log each group's details
    groups.forEach(g => {
      console.log(`  - ${g.name} | Privacy: ${g.privacy} | Status: ${g.status} | Members: ${g.currentMembers.length} | Creator: ${g.creator?._id}`);
    });
    
    res.json(groups);
  } catch (error) {
    console.error('Error fetching groups:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single travel group
// @route   GET /api/groups/:id
// @access  Public
export const getGroupById = async (req, res) => {
  try {
    const group = await TravelGroup.findById(req.params.id)
      .populate('destination')
      .populate('creator', 'name email')
      .populate('currentMembers.user', 'name email');

    if (!group) {
      return res.status(404).json({ message: 'Travel group not found' });
    }

    res.json(group);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create travel group
// @route   POST /api/groups
// @access  Private
export const createGroup = async (req, res) => {
  try {
    console.log('Creating group for user:', req.user._id);
    console.log('User ID type:', typeof req.user._id, 'Value:', req.user._id.toString());
    console.log('Group data:', req.body);
    
    const group = await TravelGroup.create({
      ...req.body,
      creator: req.user._id,
      currentMembers: [{ user: req.user._id }],
    });

    console.log('Group created with ID:', group._id);
    console.log('Group privacy:', group.privacy, 'Status:', group.status);
    console.log('Group currentMembers:', group.currentMembers);
    console.log('First member user ID:', group.currentMembers[0].user.toString());
    console.log('Invite link:', group.inviteLink || 'None (public group)');

    // Populate the group data before returning
    const populatedGroup = await TravelGroup.findById(group._id)
      .populate('destination', 'title city country')
      .populate('creator', 'name')
      .populate('currentMembers.user', 'name email');

    console.log('Returning populated group');
    res.status(201).json(populatedGroup);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Join travel group
// @route   POST /api/groups/:id/join
// @access  Private
export const joinGroup = async (req, res) => {
  try {
    const group = await TravelGroup.findById(req.params.id);

    if (!group) {
      return res.status(404).json({ message: 'Travel group not found' });
    }

    // Check if group is private - can only join via invite link
    if (group.privacy === 'private') {
      return res.status(403).json({ 
        message: 'This is a private group. You need an invite link to join.',
        error: 'PRIVATE_GROUP_INVITE_REQUIRED'
      });
    }

    // Check if group is open
    if (group.status !== 'open') {
      return res.status(400).json({ message: 'Group is not accepting new members' });
    }

    // Check if user already a member
    const isMember = group.currentMembers.some(
      (member) => {
        const memberId = member.user?._id || member.user;
        return memberId.toString() === req.user._id.toString();
      }
    );

    if (isMember) {
      return res.status(400).json({ message: 'Already a member of this group' });
    }

    group.currentMembers.push({ user: req.user._id });
    await group.save();

    const updatedGroup = await TravelGroup.findById(req.params.id)
      .populate('destination')
      .populate('creator', 'name')
      .populate('currentMembers.user', 'name email');

    res.json(updatedGroup);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Join private group via invite link
// @route   POST /api/groups/join-by-invite
// @access  Private
export const joinByInviteLink = async (req, res) => {
  try {
    const { inviteLink } = req.body;

    if (!inviteLink) {
      return res.status(400).json({ message: 'Invite link is required' });
    }

    const group = await TravelGroup.findOne({ inviteLink, privacy: 'private' });

    if (!group) {
      return res.status(404).json({ message: 'Invalid invite link or group not found' });
    }

    // Check if group is open
    if (group.status !== 'open') {
      return res.status(400).json({ message: 'Group is not accepting new members' });
    }

    // Check if user already a member
    const isMember = group.currentMembers.some(
      (member) => {
        const memberId = member.user?._id || member.user;
        return memberId.toString() === req.user._id.toString();
      }
    );

    if (isMember) {
      return res.status(400).json({ message: 'Already a member of this group' });
    }

    group.currentMembers.push({ user: req.user._id });
    await group.save();

    const updatedGroup = await TravelGroup.findById(group._id)
      .populate('destination')
      .populate('creator', 'name')
      .populate('currentMembers.user', 'name email');

    res.json(updatedGroup);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Leave travel group
// @route   POST /api/groups/:id/leave
// @access  Private
export const leaveGroup = async (req, res) => {
  try {
    const group = await TravelGroup.findById(req.params.id);

    if (!group) {
      return res.status(404).json({ message: 'Travel group not found' });
    }

    // Check if user is the creator
    if (group.creator.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'Group creator cannot leave. Delete the group instead.' });
    }

    group.currentMembers = group.currentMembers.filter(
      (member) => member.user.toString() !== req.user._id.toString()
    );

    // Update status if group is no longer full
    if (group.currentMembers.length < group.maxMembers && group.status === 'full') {
      group.status = 'open';
    }

    await group.save();

    res.json({ message: 'Left the group successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update travel group
// @route   PUT /api/groups/:id
// @access  Private
export const updateGroup = async (req, res) => {
  try {
    const group = await TravelGroup.findById(req.params.id);

    if (!group) {
      return res.status(404).json({ message: 'Travel group not found' });
    }

    // Check if user is the creator
    if (group.creator.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this group' });
    }

    const updatedGroup = await TravelGroup.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedGroup);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete travel group
// @route   DELETE /api/groups/:id
// @access  Private
export const deleteGroup = async (req, res) => {
  try {
    const group = await TravelGroup.findById(req.params.id);

    if (!group) {
      return res.status(404).json({ message: 'Travel group not found' });
    }

    // Check if user is the creator
    if (group.creator.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this group' });
    }

    await group.deleteOne();
    res.json({ message: 'Travel group removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get messages for a group
// @route   GET /api/groups/:id/messages
// @access  Private
export const getGroupMessages = async (req, res) => {
  try {
    const group = await TravelGroup.findById(req.params.id);

    if (!group) {
      return res.status(404).json({ message: 'Travel group not found' });
    }

    // Check if user is a member of the group
    const isMember = group.currentMembers.some(
      member => {
        const memberId = member.user?._id || member.user;
        return memberId.toString() === req.user._id.toString();
      }
    );

    if (!isMember) {
      return res.status(403).json({ message: 'You must be a member to view messages' });
    }

    const messages = await Message.find({ group: req.params.id })
      .populate('user', 'name email')
      .sort({ createdAt: 1 })
      .limit(100); // Limit to last 100 messages

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Send a message to a group
// @route   POST /api/groups/:id/messages
// @access  Private
export const sendGroupMessage = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Message text is required' });
    }

    const group = await TravelGroup.findById(req.params.id);

    if (!group) {
      return res.status(404).json({ message: 'Travel group not found' });
    }

    // Check if user is a member of the group
    const isMember = group.currentMembers.some(
      member => {
        const memberId = member.user?._id || member.user;
        return memberId.toString() === req.user._id.toString();
      }
    );

    if (!isMember) {
      return res.status(403).json({ message: 'You must be a member to send messages' });
    }

    const message = await Message.create({
      group: req.params.id,
      user: req.user._id,
      text: text.trim(),
    });

    // Populate user data before sending response
    await message.populate('user', 'name email');

    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

