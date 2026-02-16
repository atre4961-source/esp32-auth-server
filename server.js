const express = require("express");
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

// ======= ALLOWED CARDS =======
const allowedCards = {
  "6AC707DD": "Operator A",
  "3A6503DD": "Operator B"
};

// ======= AUTH ENDPOINT =======
app.post("/auth", (req, res) => {
  const { uid, device_id, timestamp } = req.body;

  console.log("Incoming Auth Request:");
  console.log("UID:", uid);
  console.log("Device:", device_id);
  console.log("Timestamp:", timestamp);

  if (!uid) {
    return res.status(400).json({
      allowed: false,
      user_name: null
    });
  }

  const cleanedUID = uid.replace(/\s/g, "").toUpperCase();

  if (allowedCards[cleanedUID]) {
    return res.json({
      allowed: true,
      user_name: allowedCards[cleanedUID]
    });
  }

  return res.json({
    allowed: false,
    user_name: null
  });
});

app.get("/", (req, res) => {
  res.send("ESP32 Auth Server Running");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
