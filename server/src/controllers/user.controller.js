import { createUser } from "../services/user.service.js";

export const registerUser = async (req, res) => {
  const user = await createUser(req.body);

  return res.status(201).json({
    success: true,
    message: "User registered successfully",
    data: {
      user,
    },
  });
};
