import express from "express";
import bcrypt from "bcrypt";

const app = express();
const port = 3000;

// Middleware
app.use(express.json());

// In-memory user storage
const users = [];

// Register Route
app.post("/register", async (req, res) => {
  try {
    console.log("Request Body:", req.body); // للتأكد من وصول البيانات

    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // البحث عن المستخدم
    const findUser = users.find((user) => user.email === email);
    if (findUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // تشفير كلمة المرور
    const hashedPassword = await bcrypt.hash(password, 10);

    // حفظ المستخدم
    users.push({ email, password: hashedPassword });
    console.log("Registered Users:", users); // للتأكد من حفظ المستخدم  

    res.status(201).json({
      message: "Registered successfully",
      users,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};

    // البحث عن المستخدم
    const findUser = users.find((user) => user.email === email);
    if (!findUser) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    // مقارنة كلمة المرور
    const isMatch = await bcrypt.compare(password, findUser.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    res.status(200).json({
      message: "Login successful",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

// تشغيل السيرفر
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});