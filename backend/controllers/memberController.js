const Member = require('../models/Member');

// Get all members
exports.getAllMembers = async (req, res) => {
  try {
    const members = await Member.find().select('name role image');
    res.json(members);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Get single member
exports.getMemberById = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ error: 'Member not found' });
    }
    res.json(member);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Add new member
exports.addMember = async (req, res) => {
  try {
    const { name, role, email, contact, additional_info } = req.body;
    const image = req.file ? req.file.path : null;

    const member = new Member({
      name,
      role,
      email,
      contact,
      additional_info,
      image
    });

    const savedMember = await member.save();
    res.status(201).json({
      status: 'success',
      member_id: savedMember._id
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};