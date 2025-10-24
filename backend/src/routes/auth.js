const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const users = require("../data/users");
const { authenticateToken, authorizeRoles } = require("../middleware/auth");

router.post("/login", async (req, res) => {
  const { email, password } = req.body || {};
  const user = users.find((u) => u.email === email);
  if (!user) return res.status(401).json({ message: "Ugyldigt login" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ message: "Ugyldigt login" });

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
  res.json({ token });
});

router.get("/profile", authenticateToken, (req, res) => {
  res.json({ message: "Adgang givet", user: req.user });
});

router.get(
  "/editor",
  authenticateToken,
  authorizeRoles(["editor", "admin"]),
  (req, res) => {
    res.json({ message: "Velkommen til editor panel", user: req.user });
  }
);

router.get(
  "/admin",
  authenticateToken,
  authorizeRoles(["admin"]),
  (req, res) => {
    res.json({ message: "Velkommen til admin panel", user: req.user });
  }
);

module.exports = router;
