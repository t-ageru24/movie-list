import { prisma } from "../config/db.js";
import bcrypt from "bcryptjs";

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

  res.status(201).json({ 
    message: "User registered successfully", 
    user: newUser });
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

    return res.status(200).json({ 
        status: "Login successful",
        data: {
            id: user.id,
            name: user.name,
            email: user.email,
        },
     });
};

export{register, login }; 