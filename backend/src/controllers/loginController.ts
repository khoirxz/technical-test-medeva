import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import * as yup from "yup";
import prisma from "../database/prisma";

const loginBodySchema = yup.object({
  usernameOrEmail: yup.string().required("Username atau email wajib diisi"),
  password: yup.string().required("Password wajib diisi"),
});

interface LoginResponse {
  token: string;
  user: {
    id: number;
    username: string;
    email: string;
    role: string;
    klinik_id: number;
  };
}

interface ErrorResponse {
  message: string;
}

export const login = async (
  req: Request,
  res: Response<LoginResponse | ErrorResponse>,
) => {
  const loginBody = await loginBodySchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  const user = await prisma.user.findFirst({
    where: {
      OR: [
        { username: loginBody.usernameOrEmail },
        { email: loginBody.usernameOrEmail },
      ],
    },
  });

  if (!user) {
    res.status(401).json({
      message: "Username/email atau password salah",
    });
    return;
  }

  const passwordCocok = await bcrypt.compare(loginBody.password, user.password);

  if (!passwordCocok) {
    res.status(401).json({
      message: "Username/email atau password salah",
    });
    return;
  }

  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    res.status(500).json({
      message: "JWT_SECRET belum diatur",
    });
    return;
  }

  const token = jwt.sign(
    {
      userId: user.id,
      username: user.username,
      role: user.role,
    },
    jwtSecret,
    {
      expiresIn: "1d",
    },
  );

  res.json({
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
      klinik_id: user.klinikId,
    },
  });
};
