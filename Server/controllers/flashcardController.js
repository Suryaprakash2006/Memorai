import Flashcard from "../models/Flashcard.js";

// @desc    Get all flashcards for a document
// @route   GET /api/flashcards/:documentID
// @access  Private
export const getFlashcards = async (req, res, next) => {
  try {
    const flashcards = await Flashcard.find({
      userId: req.user._id,
      documentId: req.params.documentID
    })
      .populate('documentId', 'title FileName')
      .sort({ createdAt: -1});

    res.status(200).json({
      success: true,
      count: flashcards.length,
      data: flashcards
    });
  }catch (error) {
    next(error);
  }
};

// @desc    Get all flashcard sets for a document
// @route   GET /api/flashcards
// @access  Private
export const getAllFlashcardsSets = async (req, res, next) => {
  try {
    const flashcardSets = await Flashcard.find({
      userId: req.user._id
    })
      .populate('documentId', 'title FileName')
      .sort({ createdAt: -1});
    
    res.status(200).json({
      success: true,
      count: flashcardSets.length,
      data: flashcardSets,
    });
  }catch (error) {
    next(error);
  }
};

// @desc    Mark FLashcards as reviewed
// @route   POST /api/flashcards/:cardID/review
// @access  Private
export const reviewFlashcard = async (req, res, next) => {
  try {

  }catch (error) {
    next(error);
  }
};

// @desc    Toggle star/favorite on flashcard
// @route   PUT /api/flashcards/:cardID/star
// @access  Private
export const toggleStarFlashcard = async (req, res, next) => {
  try {

  }catch (error) {
    next(error);
  }
};

// @desc    Delete flashcard set
// @route   DELETE /api/flashcards/:id
// @access  Private
export const deleteFlashcardSet = async (req, res, next) => {
  try {

  }catch (error) {
    next(error);
  }
};