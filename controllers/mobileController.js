const Mobile = require('../models/Mobile');

// Render the main page and handle Search
exports.getAllMobiles = async (req, res) => {
    try {
        let query = {};
        if (req.query.brand) {
            // Case-insensitive search for the brand
            query.brand = { $regex: req.query.brand, $options: 'i' };
        }
        const mobiles = await Mobile.find(query);
        res.render('index', { mobiles, searchQuery: req.query.brand || '' });
    } catch (err) {
        res.status(500).send("Error fetching data: " + err.message);
    }
};

// Create a new Mobile record
exports.createMobile = async (req, res) => {
    try {
        const { brand, model, ram, storage, price } = req.body;
        const newMobile = new Mobile({ brand, model, ram, storage, price });
        await newMobile.save();
        res.redirect('/');
    } catch (err) {
        res.status(500).send("Error saving data: " + err.message);
    }
};

// Update an existing Mobile record
exports.updateMobile = async (req, res) => {
    try {
        const { brand, model, ram, storage, price } = req.body;
        await Mobile.findByIdAndUpdate(req.params.id, { brand, model, ram, storage, price });
        res.redirect('/');
    } catch (err) {
        res.status(500).send("Error updating data: " + err.message);
    }
};

// Delete a Mobile record
exports.deleteMobile = async (req, res) => {
    try {
        await Mobile.findByIdAndDelete(req.params.id);
        res.redirect('/');
    } catch (err) {
        res.status(500).send("Error deleting data: " + err.message);
    }
};