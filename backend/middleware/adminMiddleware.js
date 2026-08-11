// Must run AFTER `protect` middleware, since it relies on req.user
const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    return next();
  }
  res.status(403);
  throw new Error("Access denied — admin privileges required");
};

module.exports = { admin };
