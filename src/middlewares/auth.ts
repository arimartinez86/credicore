export async function requireAppAuth(request: any, reply: any) {
  try {
    await request.jwtVerify();
  } catch (err) {
    reply.code(401).send({ error: 'Unauthorized' });
  }
}

export async function requireBoAuth(request: any, reply: any) {
  try {
    const payload = await request.jwtVerify();
    if (payload.tipo !== 'bo') {
      reply.code(403).send({ error: 'Forbidden' });
    }
  } catch (err) {
    reply.code(401).send({ error: 'Unauthorized' });
  }
}
