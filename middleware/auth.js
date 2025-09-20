// Middleware to check if user is authenticated
export const requireAuth = (req, res, next) => {
  if (req.session && req.session.user) {
    return next();
  } else {
    res.redirect('/auth/login?message=Please login to access this page');
  }
};

// Middleware to check if user is already logged in
export const redirectIfAuth = (req, res, next) => {
  if (req.session && req.session.user) {
    return res.redirect('/');
  } else {
    return next();
  }
};