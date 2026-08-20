const express = require('express');
const router = express.Router();

class User {
    constructor(username, birthdate, age, email, password, valid = false) {
        this.username = username;
        this.birthdate = birthdate;
        this.age = age;
        this.email = email;
        this.password = password;
        this.valid = valid;
    }
}

let users = [
    new User("ryan", "2000-01-01", 24, "ryan@example.com", "1234"),
    new User("bob", "1999-05-10", 25, "bob@example.com", "abcd"),
    new User("alice", "2001-09-20", 23, "alice@example.com", "pass")
];


router.post('/', (req, res) => {
    const { username, password } = req.body;

    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        user.valid = true;

        const safeUser = {
            username: user.username,
            birthdate: user.birthdate,
            age: user.age,
            email: user.email,
            valid: true
        };

        res.json(safeUser);
    } else {
        res.json({ valid: false });
    }
});

module.exports = router;
