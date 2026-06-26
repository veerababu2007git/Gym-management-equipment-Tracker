const Member = require('../models/Member');
const Equipment = require('../models/Equipment');
const Attendance = require('../models/Attendance');

exports.getDashboardStats = async (req, res) => {
  try {
    const totalMembers = await Member.countDocuments();
    const activeMembers = await Member.countDocuments({ status: 'Active' });
    const equipmentCount = await Equipment.countDocuments();
    
    // Today's bookings/attendance
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const todaysBookings = await Attendance.countDocuments({
      checkInDate: { $gte: startOfToday }
    });

    // Membership Plan Breakdown
    const planDistribution = await Member.aggregate([
      { $group: { _id: "$membershipPlan", count: { $sum: 1 } } }
    ]);

    const formattedPlanDistribution = planDistribution.map(p => ({
      name: p._id,
      value: p.count
    }));

    // Weekly Attendance Data
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const attendanceTrends = await Attendance.aggregate([
      { $match: { checkInDate: { $gte: weekAgo } } },
      { $group: { 
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$checkInDate" } }, 
          count: { $sum: 1 } 
        } 
      },
      { $sort: { _id: 1 } }
    ]);

    const formattedAttendanceTrends = attendanceTrends.map(t => ({
      date: t._id,
      checkins: t.count
    }));

    res.json({
      totalMembers,
      activeMembers,
      equipmentCount,
      todaysBookings,
      planDistribution: formattedPlanDistribution,
      attendanceTrends: formattedAttendanceTrends
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
