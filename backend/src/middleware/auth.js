const jwt = require("jsonwebtoken");

function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) return res.status(401).json({ message: "Ingen token" });

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err)
      return res.status(401).json({ message: "Token ugyldig eller udløbet" });
    req.user = decoded; // { id, email, role }
    next();
  });
}

function authorizeRoles(allowed = []) {
  return (req, res, next) => {
    if (!allowed.includes(req.user.role))
      return res.status(403).json({ message: "Adgang nægtet" });
    next();
  };
}

module.exports = { authenticateToken, authorizeRoles };
