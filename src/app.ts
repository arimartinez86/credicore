import Fastify from 'fastify';
import fastifyJwt from '@fastify/jwt';
import fastifyHelmet from '@fastify/helmet';
import fastifyCors from '@fastify/cors';
import env from './config/env';

export async function createApp() {
  const app = Fastify({
    logger: true,
  });

  await app.register(fastifyHelmet);
  await app.register(fastifyCors);
  await app.register(fastifyJwt, {
    secret: env.JWT_SECRET,
  });

  app.get('/health', async () => ({ ok: true }));

  return app;
}

export async function startApp() {
  const app = await createApp();
  
  try {
    await app.listen({ port: env.PORT, host: '0.0.0.0' });
    console.log(`✅ Server running on port ${env.PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}
