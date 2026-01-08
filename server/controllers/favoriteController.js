import User from '../models/User.js';

// @desc    Get user's favorite destinations
// @route   GET /api/favorites
// @access  Private
export const getFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('favorites');
    res.json(user.favorites);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add destination to favorites
// @route   POST /api/favorites
// @access  Private
export const addFavorite = async (req, res) => {
  try {
    const { destinationId } = req.body;
    const user = await User.findById(req.user._id);

    // Check if already in favorites
    if (user.favorites.includes(destinationId)) {
      return res.status(400).json({ message: 'Destination already in favorites' });
    }

    user.favorites.push(destinationId);
    await user.save();

    const updatedUser = await User.findById(req.user._id).populate('favorites');
    res.json(updatedUser.favorites);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Remove destination from favorites
// @route   DELETE /api/favorites/:id
// @access  Private
export const removeFavorite = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    user.favorites = user.favorites.filter(
      (fav) => fav.toString() !== req.params.id
    );

    await user.save();

    const updatedUser = await User.findById(req.user._id).populate('favorites');
    res.json(updatedUser.favorites);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
