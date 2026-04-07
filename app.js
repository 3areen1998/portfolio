const sql = require('mssql');
const ordersRepository = require('./db/ordersRepository.js');
const express = require('express');
const app = express();
const port = 3001;

const config = {
    user: 'sa',
    password: 'Areen@123',
    server: 'localhost',
    database: 'usersDB',
    options: {
        encrypt: true,
        trustServerCertificate: true
    }
};


async function testDBConnection() {
    try {
        let pool = await sql.connect(config);
        console.log('✅ Connected to the database successfully!');
        await pool.close();
    } catch (err) {
        console.error('❌ Database connection failed:', err.message);
    }
}
testDBConnection();



const authenticateToken = (req, res, next) => {
    const authHeader = req.headers.Authorization;
    console.log(authHeader);
    next();
};
app.get('/protected', authenticateToken, (req, res) => {
    res.json({ message: 'hello from protected ' });
});




app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/data', (req, res) => {
    console.log('received data:', req.body);
    res.json({ message: 'received data', data: req.body });
});



app.get('/date', (req, res) => {
    res.send(new Date().toLocaleDateString());
});
app.post('/data', (req, res) => {
    console.log('received data:', req.body);
    res.json({ message: 'received data', data: req.body });
});

app.post('/login', (req, res) => {
    const { username, password } = req.query;
    if (username === 'admin' && password === '1234') {
        res.send('longin successful');

    }
});

app.post('/signUp', async (req, res) => {
    const { username, password } = req.body;
    console.log('Received data:', req.body);
    res.status(500).json({ message: req.body });

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        await myRepository.addUser(username, hashedPassword);
        res.status(201).json({ message: 'User added successfully' });
    } catch (err) {
        console.error('Error adding user:', err);
        res.status(500).json({ message: 'Error adding user' });
    }
    ordersRepository.addNewCustomer(username, password);
});


app.post('/signin', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await MyRepository.getUserByUsername(username);
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        res.json({ message: 'Login successful' });
        //     --- Dont forget to add JWT_SECRET in .env ---
        const token = jwt.signin({ username: user.username }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token });
    } catch {
        res.status(500).json({ message: 'Error signing in, areen' });
    }
});


app.post('/newOrder', async (req, res) => {
    console.log('Received data:', req.body);
    const {
        firstName,
        FamilyName,
        YourPhoneNumber,
        YourEmail,
        YourMassage,
        YourLocation,
        YourBudget,
        YourProjectInfo
    } = req.body;

    if (
        !firstName ||
        !FamilyName ||
        !YourPhoneNumber ||
        !YourEmail ||
        !YourMassage ||
        !YourLocation ||
        !YourBudget ||
        !YourProjectInfo
    ) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    try {
        await ordersRepository.addNewOrder(firstName, FamilyName, YourPhoneNumber, YourEmail, YourMassage, YourLocation, YourBudget, YourProjectInfo);
        res.status(201).json({ message: 'Order added successfully to database!' });
    } catch (err) {
        console.error('Error adding order:', err);
        res.status(500).json({ message: 'Error adding order' });
    }
    !YourBudget ||
        !YourProjectInfo
    {
        return res.status(400).send("Missing fields");
    }

    res.status(200).send("Order added successfully");
});

// fetch("http://localhost:3001", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify({ username, password })
//   })
//   then(response => {
//     if (response.ok) {
//       window.location.href = url;
//     } else {
//       alert("Incorrect username or password.");
//     }
//   })
//   .catch(error => {
//     console.error("Error:", error);
//     alert("An error occurred while signing in.");
//   });



// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
