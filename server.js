const cors = require('cors');
const express = require('express');
const crypto = require('crypto');
const mongoose = require('mongoose');
require('dotenv').config();

const URLModel = require('./models/URL');

const app = express();
app.set('trust proxy', true);
const PORT = process.env.PORT || 3000;

// Middleware to read JSON request data
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Function to validate URLs
function isValidURL(url) {
    try {
        const parsedUrl = new global.URL(url);

        return ['http:', 'https:'].includes(parsedUrl.protocol);
    } catch {
        return false;
    }
}

// Home route
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});


// 1. Create Short URL (POST)
app.post('/shorten', async(req, res) => {

    const { url } = req.body;

    if (!url) {
        return res.status(400).json({
            error: 'URL is required'
        });
    }

    if (!isValidURL(url)) {
        return res.status(400).json({
            error: 'Please provide a valid URL'
        });
    }

    try {
        const shortCode = crypto.randomBytes(4).toString('hex');

        const newURL = await URLModel.create({
            url: url,
            shortCode: shortCode
        });

        res.status(201).json({
            message: 'Short URL created successfully',
            shortUrl: `${req.protocol}://${req.get('host')}/${newURL.shortCode}`,
            originalUrl: newURL.url,
            shortCode: newURL.shortCode
        });

    } catch (error) {
        console.error('POST Error:', error);

        res.status(500).json({
            error: 'Server error'
        });
    }
});

// Get all shortened URLs
app.get('/urls', async(req, res) => {
    try {
        const urls = await URLModel.find().sort({ createdAt: -1 });

        res.status(200).json(urls);

    } catch (error) {
        console.error('Get All URLs Error:', error);

        res.status(500).json({
            error: 'Server error'
        });
    }
});
// 2. Retrieve Original URL (GET)
app.get('/shorten/:shortCode', async(req, res) => {

    try {
        const shortCode = req.params.shortCode;

        const urlData = await URLModel.findOne({
            shortCode: shortCode
        });

        if (!urlData) {
            return res.status(404).json({
                error: 'Short URL not found'
            });
        }

        res.status(200).json({
            originalUrl: urlData.url,
            shortCode: urlData.shortCode,
            accessCount: urlData.accessCount
        });

    } catch (error) {
        console.error('GET Error:', error);

        res.status(500).json({
            error: 'Server error'
        });
    }
});


// 3. Update Short URL (PUT)
app.put('/shorten/:shortCode', async(req, res) => {

    try {
        const shortCode = req.params.shortCode;
        const { url } = req.body;

        const urlData = await URLModel.findOne({
            shortCode: shortCode
        });

        if (!urlData) {
            return res.status(404).json({
                error: 'Short URL not found'
            });
        }

        if (!url) {
            return res.status(400).json({
                error: 'URL is required'
            });
        }

        if (!isValidURL(url)) {
            return res.status(400).json({
                error: 'Please provide a valid URL'
            });
        }

        urlData.url = url;
        urlData.updatedAt = new Date();

        await urlData.save();

        res.status(200).json({
            message: 'Short URL updated successfully',
            shortCode: urlData.shortCode,
            url: urlData.url,
            createdAt: urlData.createdAt,
            updatedAt: urlData.updatedAt
        });

    } catch (error) {
        console.error('PUT Error:', error);

        res.status(500).json({
            error: 'Server error'
        });
    }
});


// 4. Delete Short URL (DELETE)
app.delete('/shorten/:shortCode', async(req, res) => {

    try {
        const shortCode = req.params.shortCode;

        const deletedURL = await URLModel.findOneAndDelete({
            shortCode: shortCode
        });

        if (!deletedURL) {
            return res.status(404).json({
                error: 'Short URL not found'
            });
        }

        res.status(200).json({
            message: 'Short URL deleted successfully',
            shortCode: shortCode
        });

    } catch (error) {
        console.error('DELETE Error:', error);

        res.status(500).json({
            error: 'Server error'
        });
    }
});


// 5. Get URL Statistics (GET)
app.get('/shorten/:shortCode/stats', async(req, res) => {

    try {
        const shortCode = req.params.shortCode;

        const urlData = await URLModel.findOne({
            shortCode: shortCode
        });

        if (!urlData) {
            return res.status(404).json({
                error: 'Short URL not found'
            });
        }

        res.status(200).json({
            originalUrl: urlData.url,
            shortCode: urlData.shortCode,
            accessCount: urlData.accessCount,
            createdAt: urlData.createdAt,
            updatedAt: urlData.updatedAt
        });

    } catch (error) {
        console.error('Stats Error:', error);

        res.status(500).json({
            error: 'Server error'
        });
    }
});


// 6. Redirect Short URL
app.get('/:shortCode', async(req, res) => {

    try {
        const shortCode = req.params.shortCode;

        const urlData = await URLModel.findOneAndUpdate({ shortCode: shortCode }, { $inc: { accessCount: 1 } }, { new: true });

        if (!urlData) {
            return res.status(404).json({
                error: 'Short URL not found'
            });
        }

        res.redirect(urlData.url);

    } catch (error) {
        console.error('Redirect Error:', error);

        res.status(500).json({
            error: 'Server error'
        });
    }
});


// Connect to MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB connected successfully!');

        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('MongoDB connection error:', error);
    });