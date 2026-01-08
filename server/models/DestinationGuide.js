import mongoose from 'mongoose';

// Define subdocument schemas explicitly
const lodgingSchema = new mongoose.Schema({
  name: String,
  type: String,
  priceRange: String,
  description: String
}, { _id: false });

const diningSchema = new mongoose.Schema({
  name: String,
  cuisine: String,
  priceRange: String,
  description: String
}, { _id: false });

const activitySchema = new mongoose.Schema({
  name: String,
  type: String,
  duration: String,
  cost: String,
  description: String
}, { _id: false });

const attractionSchema = new mongoose.Schema({
  name: String,
  type: String,
  entryFee: String,
  description: String
}, { _id: false });

const destinationGuideSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  city: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  continent: {
    type: String,
    required: true,
  },
  summary: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  photos: [String],
  tags: [String],
  attractions: [attractionSchema],
  lodging: [lodgingSchema],
  dining: [diningSchema],
  activities: [activitySchema],
  bestTimeToVisit: {
    type: String,
  },
  averageCost: {
    type: String,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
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

// Update the updatedAt timestamp before saving
destinationGuideSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

const DestinationGuide = mongoose.model('DestinationGuide', destinationGuideSchema);

export default DestinationGuide;
