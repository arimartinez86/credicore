import { FastifyReply, FastifyRequest } from 'fastify';
import { RolBO } from '@prisma/client';

export async function requireRole(minRol: RolBO) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const roleHierarchy: Record<RolBO, number> = {
      SUPER_ADMIN: 5,
      ADMIN: 4,
      OPERADOR: 3,
      DEVELOPER: 2,
      READONLY: 1,
    };

    const payload = await request.jwtVerify();
    if (!payload.rol || roleHierarchy[payload.rol] < roleHierarchy[minRol]) {
      reply.code(403).send({ error: 'Forbidden' });
    }
  };
}
