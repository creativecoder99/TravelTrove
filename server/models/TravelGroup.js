import mongoose from 'mongoose';

const travelGroupSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  destination: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DestinationGuide',
    required: true,
  },
  creator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  travelDates: {
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
  },
  maxMembers: {
    type: Number,
    required: true,
    min: 2,
  },
  currentMembers: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    joinedAt: {
      type: Date,
      default: Date.now,
    },
  }],
  status: {
    type: String,
    enum: ['open', 'full', 'closed', 'cancelled'],
    default: 'open',
  },
  privacy: {
    type: String,
    enum: ['public', 'private'],
    default: 'public',
  },
  inviteLink: {
    type: String,
    unique: true,
    sparse: true,
  },
  budget: {
    min: Number,
    max: Number,
  },
  interests: [String],
  itineraries: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TripItinerary',
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update status based on member count
travelGroupSchema.pre('save', function(next) {
  if (this.currentMembers.length >= this.maxMembers && this.status === 'open') {
    this.status = 'full';
  }
  
  // Generate invite link for private groups
  if (this.privacy === 'private' && !this.inviteLink) {
    this.inviteLink = generateInviteCode();
  }
  
  this.updatedAt = Date.now();
  next();
});

// Helper function to generate unique invite code
function generateInviteCode() {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let code = '';
  for (let i = 0; i < 10; i++) {
    code += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return code;
}

const TravelGroup = mongoose.model('TravelGroup', travelGroupSchema);

export default TravelGroup;
