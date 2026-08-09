import jwt from "jsonwebtoken";

const secret = process.env.JWT_SECRET || "dev-secret-change-me";

export function signUser(user) {
  return jwt.sign(
    { id: user.id, name: user.name, role: user.role, email: user.email },
    secret,
    { expiresIn: "7d" }
  );
}

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "Authentication required" });

  try {
    req.user = jwt.verify(token, secret);
    next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired session" });
  }
}

export function requireResponder(req, res, next) {
  if (!["responder", "admin"].includes(req.user.role)) {
    return res.status(403).json({ error: "Responder access required" });
  }
  next();
}
