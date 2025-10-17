const cron = require('node-cron');
const Capsule = require('../models/Capsule');
// const nodemailer = require('nodemailer');

// Mock email transporter (in production, configure with actual SMTP settings)
// const transporter = nodemailer.createTransport({
//   host: 'smtp.ethereal.email',
//   port: 587,
//   auth: {
//     user: 'test@ethereal.email',
//     pass: 'testpassword'
//   }
// });

const unlockCapsulesJob = cron.schedule('0 * * * *', async () => {
  console.log('Running capsule unlock job...');
  
  try {
    // Find locked capsules whose unlock date has passed
    const now = new Date();
    const capsulesToUnlock = await Capsule.find({
      status: 'locked',
      unlockDate: { $lte: now }
    });
    
    if (capsulesToUnlock.length === 0) {
      console.log('No capsules to unlock');
      return;
    }
    
    console.log(`Found ${capsulesToUnlock.length} capsules to unlock`);
    
    // Update status of capsules to unlocked
    const capsuleIds = capsulesToUnlock.map(capsule => capsule._id);
    await Capsule.updateMany(
      { _id: { $in: capsuleIds } },
      { $set: { status: 'unlocked' } }
    );
    
    console.log(`Successfully unlocked ${capsulesToUnlock.length} capsules`);
    
    // TODO: Send notification emails to users
    // This would require joining with the User collection to get email addresses
    // Example:
    // for (const capsule of capsulesToUnlock) {
    //   const user = await User.findById(capsule.createdBy);
    //   if (user) {
    //     await transporter.sendMail({
    //       from: 'timecapsule@example.com',
    //       to: user.email,
    //       subject: 'Your Time Capsule is Unlocked!',
    //       text: `Hello ${user.name}, your time capsule "${capsule.title}" has been unlocked!`
    //     });
    //   }
    // }
    
  } catch (error) {
    console.error('Error in capsule unlock job:', error);
  }
});

module.exports = unlockCapsulesJob;