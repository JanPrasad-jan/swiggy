const vendorController = require('../controllers/vendorController');
const express = require('express');

const router = express.Router();

router.post('/register', vendorController.VendorRegister);
router.post('/login', vendorController.vendorLogin);

router.get('/all-vendors', vendorController.getALLVendors);
router.get('/single-vendor/:',vendorController.getVendorById);

module.exports = router;
