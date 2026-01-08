import Review from '../models/Review.js';

// @desc    Get reviews for a destination or itinerary
// @route   GET /api/reviews/:type/:id?location=x&activity=y
// @access  Public
export const getReviews = async (req, res) => {
  try {
    const { type, id } = req.params;
    const { location, activity, rating } = req.query;

    // Build query
    const query = {};
    
    if (type === 'destination') {
      query.destination = id;
      query.reviewType = 'destination';
    } else if (type === 'itinerary') {
      query.itinerary = id;
      query.reviewType = 'itinerary';
    } else {
      return res.status(400).json({ message: 'Invalid review type. Must be "destination" or "itinerary"' });
    }

    // Apply filters
    if (location) query.location = location;
    if (activity) query.activity = activity;
    if (rating) query.rating = parseInt(rating);

    const reviews = await Review.find(query)
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    // Calculate average rating
    const avgRating = reviews.length > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
      : 0;

    res.json({
      reviews,
      totalReviews: reviews.length,
      averageRating: Math.round(avgRating * 10) / 10,
      filters: {
        locations: [...new Set(reviews.map(r => r.location).filter(Boolean))],
        activities: [...new Set(reviews.map(r => r.activity).filter(Boolean))]
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get reviews for a destination (legacy support)
// @route   GET /api/reviews/destination/:destinationId
// @access  Public
export const getDestinationReviews = async (req, res) => {
  req.params.type = 'destination';
  req.params.id = req.params.destinationId;
  return getReviews(req, res);
};

// @desc    Create a review
// @route   POST /api/reviews
// @access  Private
export const createReview = async (req, res) => {
  try {
    const { reviewType, destination, itinerary, rating, title, comment, location, activity, visitDate } = req.body;

    if (!req.user) {
      return res.status(401).json({ message: 'You must be logged in to leave a review' });
    }

    // Validate reviewType
    if (!reviewType || !['destination', 'itinerary'].includes(reviewType)) {
      return res.status(400).json({ message: 'Review type must be either "destination" or "itinerary"' });
    }

    // Check if user already reviewed this item
    const query = { user: req.user._id };
    if (reviewType === 'destination') {
      if (!destination) {
        return res.status(400).json({ message: 'Destination ID is required' });
      }
      query.destination = destination;
    } else {
      if (!itinerary) {
        return res.status(400).json({ message: 'Itinerary ID is required' });
      }
      query.itinerary = itinerary;
    }

    const existingReview = await Review.findOne(query);
    if (existingReview) {
      return res.status(400).json({ message: `You have already reviewed this ${reviewType}` });
    }

    const review = await Review.create({
      reviewType,
      destination: reviewType === 'destination' ? destination : undefined,
      itinerary: reviewType === 'itinerary' ? itinerary : undefined,
      user: req.user._id,
      userName: req.user.name,
      rating,
      title,
      comment,
      location,
      activity,
      visitDate,
    });

    const populatedReview = await Review.findById(review._id).populate('user', 'name');
    res.status(201).json(populatedReview);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a review
// @route   PUT /api/reviews/:id
// @access  Private
export const updateReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    // Check ownership
    if (review.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this review' });
    }

    const updatedReview = await Review.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedReview);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private
export const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    // Check ownership or admin role
    const isOwner = review.user.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Not authorized to delete this review' });
    }

    await review.deleteOne();
    res.json({ message: 'Review removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
