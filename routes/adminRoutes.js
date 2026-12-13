
const express = require('express');
const router = express.Router();

const {
    adminregister,
    adminlogin,
    AdminUpdateprofile,
    AdminDeleteUserProfile,
    adminCreateBook,
    Admingetallbooks,
    Adminupdatebook,
    Admindeletebook,
    Adminlogout
} = require('../controllers/adminControllers');

const { upload } = require('../middlewares/uploadmiddleware');
const { authmiddleware } = require('../middlewares/usermiddlewares');
const { adminmiddleware } = require('../middlewares/adminmiddleware');

router.post('/admin/register', adminregister);

router.post('/admin/login', adminlogin);

router.put(
    '/admin/userprofile/update/:id',
    authmiddleware,
    adminmiddleware,
    AdminUpdateprofile
);

router.delete(
    '/admin/userprofile/delete/:id',
    authmiddleware,
    adminmiddleware,
    AdminDeleteUserProfile
);

// Create book with image upload
router.post(
    '/admin/created/book',
    authmiddleware,
    adminmiddleware,
    upload.single('coverimage'),
    adminCreateBook
);

router.get(
    '/admin/getallbooks',
    authmiddleware,
    adminmiddleware,
    Admingetallbooks
);

// Update book with image
router.put(
    '/admin/update/book/:id',
    authmiddleware,
    adminmiddleware,
    upload.single('coverimage'),
    Adminupdatebook
);

router.delete(
    '/admin/delete/book/:id',
    authmiddleware,
    adminmiddleware,
    Admindeletebook
);

router.post(
    '/admin/logout',
    authmiddleware,
    adminmiddleware,
    Adminlogout
);

module.exports = router;
