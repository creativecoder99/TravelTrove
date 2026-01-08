import TripItinerary from '../models/TripItinerary.js';

// @desc    Get all public itineraries
// @route   GET /api/itineraries
// @access  Public
export const getItineraries = async (req, res) => {
  try {
    const itineraries = await TripItinerary.find({ isPublic: true })
      .populate('destination', 'title city country')
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    res.json(itineraries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's itineraries
// @route   GET /api/itineraries/my
// @access  Private
export const getMyItineraries = async (req, res) => {
  try {
    const itineraries = await TripItinerary.find({ user: req.user._id })
      .populate('destination', 'title city country photos')
      .sort({ createdAt: -1 });

    res.json(itineraries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single itinerary
// @route   GET /api/itineraries/:id
// @access  Public
export const getItineraryById = async (req, res) => {
  try {
    const itinerary = await TripItinerary.findById(req.params.id)
      .populate('destination')
      .populate('user', 'name email');

    if (!itinerary) {
      return res.status(404).json({ message: 'Itinerary not found' });
    }

    // Check if itinerary is public or belongs to user
    if (!itinerary.isPublic && itinerary.user._id.toString() !== req.user?._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to view this itinerary' });
    }

    res.json(itinerary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create itinerary
// @route   POST /api/itineraries
// @access  Private
export const createItinerary = async (req, res) => {
  try {
    const itinerary = await TripItinerary.create({
      ...req.body,
      user: req.user._id,
    });

    // Populate destination and user before sending response
    await itinerary.populate('destination');
    await itinerary.populate('user', 'name email');

    res.status(201).json(itinerary);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update itinerary
// @route   PUT /api/itineraries/:id
// @access  Private
export const updateItinerary = async (req, res) => {
  try {
    const itinerary = await TripItinerary.findById(req.params.id);

    if (!itinerary) {
      return res.status(404).json({ message: 'Itinerary not found' });
    }

    // Check ownership
    if (itinerary.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this itinerary' });
    }

    const updatedItinerary = await TripItinerary.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedItinerary);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete itinerary
// @route   DELETE /api/itineraries/:id
// @access  Private
export const deleteItinerary = async (req, res) => {
  try {
    const itinerary = await TripItinerary.findById(req.params.id);

    if (!itinerary) {
      return res.status(404).json({ message: 'Itinerary not found' });
    }

    // Check ownership
    if (itinerary.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this itinerary' });
    }

    await itinerary.deleteOne();
    res.json({ message: 'Itinerary removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
