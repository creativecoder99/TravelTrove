import mongoose from 'mongoose';

const dayPlanSchema = new mongoose.Schema({
  day: {
    type: Number,
    required: true,
  },
  title: String,
  activities: [{
    time: String,
    activity: String,
    location: String,
    notes: String,
  }],
  lodging: {
    name: String,
    type: String, // hotel, hostel, resort, etc.
    address: String,
    priceRange: String,
  },
  dining: [{
    name: String,
    type: String, // breakfast, lunch, dinner
    cuisine: String,
    priceRange: String,
  }],
}, { _id: false });

const tripItinerarySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  destination: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DestinationGuide',
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  numberOfDays: {
    type: Number,
  },
  budget: {
    type: Number,
  },
  travelers: {
    type: Number,
    default: 1,
  },
  dayPlans: [dayPlanSchema],
  notes: {
    type: String,
  },
  recommendations: {
    lodging: [{
      name: String,
      type: String,
      rating: Number,
      priceRange: String,
      amenities: [String],
    }],
    dining: [{
      name: String,
      cuisine: String,
      rating: Number,
      priceRange: String,
      mealType: [String], // breakfast, lunch, dinner
    }],
    activities: [{
      name: String,
      category: String,
      duration: String,
      priceRange: String,
    }],
  },
  isPublic: {
    type: Boolean,
    default: false,
  },
  shareLink: {
    type: String,
    unique: true,
    sparse: true,
  },
  group: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TravelGroup',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Calculate number of days before saving
tripItinerarySchema.pre('save', function(next) {
  if (this.startDate && this.endDate) {
    const diffTime = Math.abs(this.endDate - this.startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    this.numberOfDays = diffDays;
  }
  
  // Generate share link for public itineraries
  if (this.isPublic && !this.shareLink) {
    this.shareLink = generateShareCode();
  }
  
  this.updatedAt = Date.now();
  next();
});

// Helper function to generate unique share code
function generateShareCode() {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let code = '';
  for (let i = 0; i < 10; i++) {
    code += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return code;
}

const TripItinerary = mongoose.model('TripItinerary', tripItinerarySchema);

export default TripItinerary;
