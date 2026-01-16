const express = require('express');
const User = require('../models/User');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

router.get('/', (req, res) => {
    res.send('User routes are working!');
});

router.post('/register', async (req, res) => {

    const user = new User(req.body);
    console.log("line1");
    // await user.save();
    try {
        await user.save()
            .then(res => {
                return res.json({ user, message: "User Created Successfully" });
            })
            .catch(err => console.log("Unable yto register user", err));
    } catch (err) {
        console.log("Error", err);
    }

});

router.post('/login', async (req, res) => {
    console.log(req.body);
    try {
        const { email, password } = req.body;
        const users = await User.find();
        console.log(users);
        const user = await User.findOne({ email });

        if (!user) {
            throw new Error('Unable to login , invalid credentials');
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            throw new Error('Unable to login ,  invalid credentials');
        }

        const token = jwt.sign({
            _id: user._id.toString()
        }, process.env.JWT_SECRET_KEY);

        res.send({ user, token, message: "Logged in successfully" });
    }
    catch (err) {
        res.status(400).send({ error: err });
    }
});

// register a user
// login a user
module.exports = router;

