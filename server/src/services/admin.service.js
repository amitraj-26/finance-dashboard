import prisma from '../config/db.js';

export const getAllUsers = () => {
  return prisma.user.findMany();
};

export const updateUserRole = (id, role) => {
  return prisma.user.update({
    where: { id: Number(id) },
    data: { role }
  });
};

export const deleteUser = async (id) => {
  await prisma.record.deleteMany({
    where: { userId: Number(id) }
  });

  return prisma.user.delete({
    where: { id: Number(id) }
  });
};