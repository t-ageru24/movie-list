import { prisma } from "../config/db.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken.js";

const register = async (req, res) => {
  // Registration logic here
  const { name, email, password } = req.body;

  //check if user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email: email },
  });

  if (existingUser) {
    return res
    .status(400)
    .json({ message: "User already exists" });
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  // Create new user
  const newUser = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
    },
  });

  //Generate JWT token for the new user
  const token = generateToken(newUser.id, res);

  res.status(201).json({ 
    message: "User registered successfully", 
    user: newUser,
    token: token
  });
};

// jwt token generation and login logic can be added here in the future
const login = async (req, res) => {
  // Login logic here
  const { email, password } = req.body;
  // Check if email exists
  const user = await prisma.user.findUnique({
    where: { email: email },
  });
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    //Generate JWT token logic can be added here in the future
    const token = generateToken(user.id, res);
    return res.status(200).json({ 
        status: "Login successful",
        data: {
            id: user.id,
            // name: user.name,
            email: user.email,
        },
        token: token
     });
};

const logout = async (_req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true, 
    expires: new Date(0),

    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 0
  });
  return res.status(200).json({ 
    status: "Success",
    message: "Logout successful"
  });
};

export{register, login, logout }; 
