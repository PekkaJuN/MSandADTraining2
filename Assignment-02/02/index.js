const express = require("express");

const app = express();
const port = 8080;

const db = [
    { id: 1, latitude: 60, longitude: 60 },
    { id: 2, latitude: 61, longitude: 50 },
    { id: 3, latitude: 62, longitude: 51 },
];
app.use(express.json());
app.use(express.static("frontend"));

app.get("/api/locations", (req, res) => {
    res.json(db);
});

app.get("/api/locations/:myId", (req, res) => {
    const id = Number(req.params.myId);
    // find the location with the given id and send it as JSON
    const location = db.find((loc) => loc.id === id);

    if (!location) {
        return res.status(404).json({ error: `Location ${id} not found` });
    }

    res.json(location);
});

app.delete("/api/locations/:myId", (req, res) => {
    const id = Number(req.params.myId);
    // remove the location with the given id from db
    const index = db.findIndex((loc) => loc.id === id);

    if (index === -1) {
        return res.status(404).json({ error: `Location ${id} not found` });
    }

    db.splice(index, 1);
    res.send();
    res.status(204).json(index);
});

app.post("/api/locations", (req, res) => {
    const latitude = Number(req.body.latitude);
    const longitude = Number(req.body.longitude);

    if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
        return res.status(400).json({ error: "latitude and longitude must be numbers" });
    }
    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
        return res.status(400).json({ error: "latitude must be -90..90 and longitude -180..180" });
    }

    // luo uusi id: suurin olemassa oleva + 1
    const id = db.length > 0 ? Math.max(...db.map((loc) => loc.id)) + 1 : 1;

    const location = { id, latitude, longitude };
    db.push(location);

    res.status(201).json(location);
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});