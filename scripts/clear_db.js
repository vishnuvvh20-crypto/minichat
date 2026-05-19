const mongoose = require('mongoose');
require('dotenv').config();

const UserSchema = new mongoose.Schema({}, { strict: false });
const User = mongoose.models.User || mongoose.model('User', UserSchema);

const MessageSchema = new mongoose.Schema({}, { strict: false });
const Message = mongoose.models.Message || mongoose.model('Message', MessageSchema);

async function clearDB() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected!');

    console.log('Deleting users...');
    const uRes = await User.deleteMany({});
    console.log(`Deleted ${uRes.deletedCount} users.`);

    console.log('Deleting messages...');
    const mRes = await Message.deleteMany({});
    console.log(`Deleted ${mRes.deletedCount} messages.`);

    console.log('Database cleared successfully!');
  } catch (err) {
    console.error('Error clearing DB:', err);
  } finally {
    await mongoose.disconnect();
  }
}

clearDB();
