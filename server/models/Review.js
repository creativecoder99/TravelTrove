import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  // Reference to either Destination or Itinerary
  reviewType: {
    type: String,
    enum: ['destination', 'itinerary'],
    required: true,
  },
  destination: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DestinationGuide',
  },
  itinerary: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TripItinerary',
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  userName: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  comment: {
    type: String,
    required: true,
    minlength: 10,
    maxlength: 1000,
  },
  location: {
    type: String,
    trim: true,
  },
  activity: {
    type: String,
    trim: true,
  },
  visitDate: {
    type: Date,
  },
  photos: [String],
  helpful: {
    type: Number,
    default: 0,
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
reviewSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Validation: either destination or itinerary must be set
reviewSchema.pre('validate', function(next) {
  if (this.reviewType === 'destination' && !this.destination) {
    return next(new Error('Destination is required for destination reviews'));
  }
  if (this.reviewType === 'itinerary' && !this.itinerary) {
    return next(new Error('Itinerary is required for itinerary reviews'));
  }
  next();
});

// Indexes for efficient querying and filtering
reviewSchema.index({ destination: 1, rating: -1 });
reviewSchema.index({ itinerary: 1, rating: -1 });
reviewSchema.index({ location: 1 });
reviewSchema.index({ activity: 1 });
reviewSchema.index({ user: 1 });

const Review = mongoose.model('Review', reviewSchema);

export default Review;
