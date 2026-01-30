const express = require("express");
const router = express.Router();
const {
  createEvent,
  getEvents,
  getRecommendations,
  getEventDetails,
  updateEvent,
  deleteEvent,
  updateStatus,
  getParticipants,
} = require("../controllers/eventController");
const auth = require("../middlewares/authMiddleware");
const requireRole = require("../middlewares/roleMiddleware");
const { addReview, getReviews } = require("../controllers/reviewController");

const upload = require("../config/cloudinary");

router.get("/", auth.optional, getEvents);
router.get("/recommendations", auth.required, getRecommendations);
router.post("/", auth.required, requireRole("ORGANIZER", "ADMIN"), upload.fields([{ name: 'coverImage', maxCount: 1 }, { name: 'document', maxCount: 1 }]), createEvent);
router.get("/:id", auth.optional, getEventDetails);
router.put(
  "/:id",
  auth.required,
  requireRole("ORGANIZER", "ADMIN"),
  upload.fields([{ name: 'coverImage', maxCount: 1 }, { name: 'document', maxCount: 1 }]),
  updateEvent
);

router.delete(
  "/:id",
  auth.required,
  requireRole("ORGANIZER", "ADMIN"),
  deleteEvent
);

router.patch("/:id/status", auth.required, requireRole("ADMIN"), updateStatus);

router.get(
  "/:id/participants",
  auth.required,
  requireRole("ORGANIZER", "ADMIN"),
  getParticipants
);

router.post("/:id/reviews", auth.required, requireRole("STUDENT"), addReview);

router.get("/:id/reviews", auth.optional, getReviews);

module.exports = router;
