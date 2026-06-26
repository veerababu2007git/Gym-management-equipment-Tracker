require('dotenv').config();
const mongoose = require('mongoose');
const QRCode = require('qrcode');
const Member = require('./models/Member');
const Equipment = require('./models/Equipment');
const connectDB = require('./config/db');

const seedData = async () => {
  await connectDB();
  
  try {
    // Clear existing data to replace them with the new names
    await Member.deleteMany();
    console.log('Cleared old members...');

    const newMembers = [
      {
        name: 'Vamsi',
        email: 'vamsi@example.com',
        phone: '987-654-3210',
        membershipPlan: 'Premium',
        joinDate: new Date('2024-01-01'),
        expiryDate: new Date('2025-01-01'),
        status: 'Active'
      },
      {
        name: 'Mahendra',
        email: 'mahendra@example.com',
        phone: '876-543-2109',
        membershipPlan: 'VIP',
        joinDate: new Date('2024-03-15'),
        expiryDate: new Date('2025-03-15'),
        status: 'Active'
      },
      {
        name: 'Veera Babu',
        email: 'veerababu@example.com',
        phone: '765-432-1098',
        membershipPlan: 'Basic',
        joinDate: new Date('2023-05-10'),
        expiryDate: new Date('2024-05-10'),
        status: 'Expired'
      },
      {
        name: 'Sai Kumar',
        email: 'saikumar@example.com',
        phone: '654-321-0987',
        membershipPlan: 'Premium',
        joinDate: new Date('2024-06-20'),
        expiryDate: new Date('2025-06-20'),
        status: 'Active'
      },
      {
        name: 'Siva Devara',
        email: 'sivadevara@example.com',
        phone: '543-210-9876',
        membershipPlan: 'Basic',
        joinDate: new Date('2023-11-25'),
        expiryDate: new Date('2024-11-25'),
        status: 'Active'
      }
    ];

    console.log('Inserting new members...');
    
    for (const memberData of newMembers) {
      const newMember = new Member(memberData);
      await newMember.save();
      
      // Generate QR code
      const qrCodeDataUrl = await QRCode.toDataURL(newMember._id.toString());
      newMember.qrCode = qrCodeDataUrl;
      await newMember.save();
      console.log(`Added member: ${newMember.name}`);
    }

    console.log('Data seeded successfully!');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
