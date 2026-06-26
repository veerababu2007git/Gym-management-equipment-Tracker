const Class = require('../models/Class');

exports.getClasses = async (req, res) => {
  try {
    const classes = await Class.find().populate('enrolledMembers', 'name email');
    res.json(classes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addClass = async (req, res) => {
  try {
    const newClass = new Class(req.body);
    const savedClass = await newClass.save();
    res.status(201).json(savedClass);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteClass = async (req, res) => {
  try {
    await Class.findByIdAndDelete(req.params.id);
    res.json({ message: 'Class deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.enrollMember = async (req, res) => {
  try {
    const fitnessClass = await Class.findById(req.params.id);
    if (!fitnessClass) return res.status(404).json({ message: 'Class not found' });
    
    if (fitnessClass.enrolledMembers.length >= fitnessClass.maxMembers) {
      return res.status(400).json({ message: 'Class is full' });
    }

    if (fitnessClass.enrolledMembers.includes(req.body.memberId)) {
        return res.status(400).json({ message: 'Member already enrolled' });
    }

    fitnessClass.enrolledMembers.push(req.body.memberId);
    await fitnessClass.save();
    res.json(fitnessClass);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
