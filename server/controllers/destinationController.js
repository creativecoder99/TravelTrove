import DestinationGuide from '../models/DestinationGuide.js';

// @desc    Get all destinations
// @route   GET /api/destinations
// @access  Public
export const getDestinations = async (req, res) => {
  try {
    const { search, continent, tags } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } },
        { country: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    if (continent) {
      query.continent = continent;
    }

    if (tags) {
      query.tags = { $in: tags.split(',') };
    }

    const destinations = await DestinationGuide.find(query)
      .populate('createdBy', 'name')
      .sort({ createdAt: -1 });

    res.json(destinations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single destination
// @route   GET /api/destinations/:id
// @access  Public
export const getDestinationById = async (req, res) => {
  try {
    const destination = await DestinationGuide.findById(req.params.id)
      .populate('createdBy', 'name email');

    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' });
    }

    res.json(destination);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new destination
// @route   POST /api/destinations
// @access  Private/Admin
export const createDestination = async (req, res) => {
  try {
    const destination = await DestinationGuide.create({
      ...req.body,
      createdBy: req.user._id,
    });

    res.status(201).json(destination);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update destination
// @route   PUT /api/destinations/:id
// @access  Private/Admin
export const updateDestination = async (req, res) => {
  try {
    const destination = await DestinationGuide.findById(req.params.id);

    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' });
    }

    const updatedDestination = await DestinationGuide.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedDestination);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete destination
// @route   DELETE /api/destinations/:id
// @access  Private/Admin
export const deleteDestination = async (req, res) => {
  try {
    const destination = await DestinationGuide.findById(req.params.id);

    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' });
    }

    await destination.deleteOne();
    res.json({ message: 'Destination removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
