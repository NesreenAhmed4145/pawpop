const express = require('express');
const router = express.Router();
const bookingCtrl = require('../controllers/bookingController');
const authMiddleware = require('../middlewares/auth');
const adminMiddleware = require('../middlewares/adminMiddleware');


router.get('/:accommodationId/availability', authMiddleware, bookingCtrl.checkAvailability);

router.post('/', authMiddleware, bookingCtrl.createBooking);

router.get('/me', authMiddleware, bookingCtrl.getMyBookings);

router.get('/:bookingId', authMiddleware, bookingCtrl.getBookingById);

router.patch('/:bookingId', authMiddleware, bookingCtrl.updateBooking);

router.patch('/:bookingId/cancel', authMiddleware, bookingCtrl.cancelBooking);



router.get('/admin/all', authMiddleware, adminMiddleware, bookingCtrl.adminGetAllBookings);

router.get('/admin/:bookingId', authMiddleware, adminMiddleware, bookingCtrl.adminGetBookingById);

router.patch('/admin/:bookingId', authMiddleware, adminMiddleware, bookingCtrl.adminUpdateBooking);

router.patch('/admin/:bookingId/status', authMiddleware, adminMiddleware, bookingCtrl.adminUpdateBookingStatus);

module.exports = router;
