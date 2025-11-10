import Event from '../models/Event.js';
import User from '../models/User.js';

// @desc    Create a new event
// @route   POST /api/events
// @access  Private
export const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      date,
      location,
      maxParticipants,
      category,
      pointsReward,
    } = req.body;

    const event = await Event.create({
      title,
      description,
      date,
      location,
      creator: req.user._id,
      maxParticipants,
      category,
      pointsReward,
    });

    // Add event to user's created events
    await User.findByIdAndUpdate(req.user._id, {
      $push: { eventsCreated: event._id },
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all events
// @route   GET /api/events
// @access  Public
export const getEvents = async (req, res) => {
  try {
    const events = await Event.find({})
      .populate('creator', 'username')
      .sort({ date: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get event by ID
// @route   GET /api/events/:id
// @access  Public
export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('creator', 'username')
      .populate('participants', 'username');

    if (event) {
      res.json(event);
    } else {
      res.status(404);
      throw new Error('Event not found');
    }
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

// @desc    Update event
// @route   PUT /api/events/:id
// @access  Private
export const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      res.status(404);
      throw new Error('Event not found');
    }

    // Check if user is event creator
    if (event.creator.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('Not authorized to update this event');
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedEvent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Private
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      res.status(404);
      throw new Error('Event not found');
    }

    // Check if user is event creator
    if (event.creator.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('Not authorized to delete this event');
    }

    await event.remove();
    res.json({ message: 'Event removed' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Join event
// @route   POST /api/events/:id/join
// @access  Private
export const joinEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      res.status(404);
      throw new Error('Event not found');
    }

    // Check if event is full
    if (event.participants.length >= event.maxParticipants) {
      res.status(400);
      throw new Error('Event is full');
    }

    // Check if user is already participating
    if (event.participants.includes(req.user._id)) {
      res.status(400);
      throw new Error('Already joined this event');
    }

    // Add user to participants and update points
    await Event.findByIdAndUpdate(req.params.id, {
      $push: { participants: req.user._id },
    });

    await User.findByIdAndUpdate(req.user._id, {
      $push: { eventsJoined: event._id },
      $inc: { points: event.pointsReward },
    });

    res.json({ message: 'Successfully joined event' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};