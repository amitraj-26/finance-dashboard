import prisma from '../config/db.js';

export const getAllUsersWithRecords = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      include: {
        records: true,
      },
    });

    res.json(users);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error fetching users" });
  }
};