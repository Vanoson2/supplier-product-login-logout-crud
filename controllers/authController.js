import User from "../models/User.js";

// Show registration form
export const showRegister = (req, res) => {
  res.render("auth/register", { 
    error: req.query.error || null,
    title: "Đăng ký tài khoản"
  });
};

// Handle registration
export const register = async (req, res) => {
  try {
    const { username, email, password, phone, confirmPassword } = req.body;
    
    // Basic validation
    if (!username || !email || !password || !phone) {
      return res.redirect("/auth/register?error=Vui lòng điền đầy đủ thông tin");
    }
    
    if (password !== confirmPassword) {
      return res.redirect("/auth/register?error=Mật khẩu xác nhận không khớp");
    }
    
    if (password.length < 6) {
      return res.redirect("/auth/register?error=Mật khẩu phải có ít nhất 6 ký tự");
    }

    // Check if user already exists
    const existingUser = await User.findOne({ 
      $or: [{ username }, { email }] 
    });
    
    if (existingUser) {
      return res.redirect("/auth/register?error=Username hoặc email đã được sử dụng");
    }

    // Create new user
    const user = new User({ username, email, password, phone });
    await user.save();

    res.redirect("/auth/login?message=Đăng ký thành công! Vui lòng đăng nhập.");
  } catch (error) {
    console.error("Registration error:", error);
    res.redirect("/auth/register?error=Đã xảy ra lỗi khi đăng ký");
  }
};

// Show login form
export const showLogin = (req, res) => {
  res.render("auth/login", { 
    error: req.query.error || null,
    message: req.query.message || null,
    title: "Đăng nhập"
  });
};

// Handle login
export const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.redirect("/auth/login?error=Vui lòng nhập username và mật khẩu");
    }

    // Find user by username or email
    const user = await User.findOne({
      $or: [{ username }, { email: username }]
    });

    if (!user) {
      return res.redirect("/auth/login?error=Username hoặc mật khẩu không đúng");
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.redirect("/auth/login?error=Username hoặc mật khẩu không đúng");
    }

    // Create session
    req.session.user = {
      id: user._id,
      username: user.username,
      email: user.email,
      phone: user.phone
    };

    res.redirect("/");
  } catch (error) {
    console.error("Login error:", error);
    res.redirect("/auth/login?error=Đã xảy ra lỗi khi đăng nhập");
  }
};

// Handle logout
export const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error("Logout error:", err);
      return res.redirect("/");
    }
    res.clearCookie('connect.sid');
    res.redirect("/auth/login?message=Đăng xuất thành công");
  });
};

// Show forgot password form
export const showForgotPassword = (req, res) => {
  res.render("auth/forgot-password", { 
    error: req.query.error || null,
    message: req.query.message || null,
    title: "Quên mật khẩu"
  });
};

// Handle forgot password (simplified - just show message)
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      return res.redirect("/auth/forgot-password?error=Vui lòng nhập email");
    }

    // Check if user exists
    const user = await User.findOne({ email });
    
    if (!user) {
      return res.redirect("/auth/forgot-password?error=Email không tồn tại trong hệ thống");
    }

    // In a real app, you would send an email here
    res.redirect("/auth/forgot-password?message=Đã gửi hướng dẫn reset mật khẩu đến email của bạn");
  } catch (error) {
    console.error("Forgot password error:", error);
    res.redirect("/auth/forgot-password?error=Đã xảy ra lỗi");
  }
};