import { PrismaClient } from '@prisma/client';
import md5 from 'md5';

const prisma = new PrismaClient();

export const getALLUser = async (req, res) => {
  try {
    const result = await prisma.user.findMany();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const result = await prisma.user.findUnique({
      where: { userID: parseInt(req.params.id) }
    });
    if (!result) return res.status(404).json({ message: "User not found" });
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addUser = async (req, res) => {
  const { firstName, lastName, email, role, password } = req.body;
  try {
    const result = await prisma.user.create({
      data: {
        firstName,
        lastName,
        email,
        role,
        password: md5(password)
      }
    });
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const editUser = async (req, res) => {
  const { firstName, lastName, email, role, password } = req.body;
  try {
    const result = await prisma.user.update({
      where: { userID: parseInt(req.params.id) },
      data: {
        firstName,
        lastName,
        email,
        role,
        ...(password && { password: md5(password) }) // update password hanya kalau ada
      }
    });
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const result = await prisma.user.delete({
      where: { userID: parseInt(req.params.id) }
    });
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
