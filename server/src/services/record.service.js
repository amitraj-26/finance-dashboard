import prisma from '../config/db.js';

// CREATE
export const createRecord = (data, userId) => {
  return prisma.record.create({
    data: {
      ...data,
      date: new Date(data.date),
      userId
    }
  });
};

// GET (ADVANCED)
export const getRecordsAdvanced = async (user, query) => {
  const {
    page = 1,
    limit = 5,
    type,
    category,
    search
  } = query;

  const where = {
    ...(user.role !== 'ADMIN' && { userId: user.id }),
    ...(type && { type }),
    ...(category && { category }),
    ...(search && {
      OR: [
        { category: { contains: search, mode: 'insensitive' } },
        { note: { contains: search, mode: 'insensitive' } }
      ]
    })
  };

  const records = await prisma.record.findMany({
    where,
    skip: (page - 1) * limit,
    take: Number(limit)
  });

  const total = await prisma.record.count({ where });

  return {
    data: records,
    total
  };
};

// UPDATE
export const updateRecord = (id, userId, data) => {
  return prisma.record.update({
    where: { id: Number(id) },
    data: {
      ...data,
      date: new Date(data.date)
    }
  });
};

// DELETE
export const deleteRecord = (id, userId) => {
  return prisma.record.delete({
    where: { id: Number(id) }
  });
};