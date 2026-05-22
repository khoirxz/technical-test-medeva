import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import * as yup from "yup";
import prisma from "../database/prisma";

const loginBodySchema = yup.object({
  email: yup.string().email("Format email tidak valid").required("Email wajib diisi"),
  password: yup.string().required("Password wajib diisi"),
});

interface LoginResponse {
  token: string;
  user: {
    id: string;
    namaLengkap: string;
    email: string;
    isAdmin: boolean;
    klinikId: string;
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

  const user = await prisma.user.findUnique({
    where: { email: loginBody.email },
  });

  if (!user) {
    res.status(401).json({
      message: "Email atau password salah",
    });
    return;
  }

  const passwordCocok = await bcrypt.compare(loginBody.password, user.passwordHash);

  if (!passwordCocok) {
    res.status(401).json({
      message: "Email atau password salah",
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
      namaLengkap: user.namaLengkap,
      isAdmin: user.isAdmin,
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
      namaLengkap: user.namaLengkap,
      email: user.email,
      isAdmin: user.isAdmin,
      klinikId: user.klinikId,
    },
  });
};
