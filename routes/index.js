const express = require('express');
const router = express.Router();
const mobileController = require('../controllers/mobileController');

router.get('/', mobileController.getAllMobiles);
router.post('/add', mobileController.createMobile);
router.post('/edit/:id', mobileController.updateMobile);
router.post('/delete/:id', mobileController.deleteMobile);

module.exports = router;