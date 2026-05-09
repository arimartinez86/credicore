import { PrismaClient } from '@prisma/client';
import Decimal from 'decimal.js';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Provincias
  const provincias = await Promise.all([
    prisma.provincia.upsert({
      where: { codigo: 'BA' },
      update: {},
      create: { nombre: 'Buenos Aires', codigo: 'BA' },
    }),
    prisma.provincia.upsert({
      where: { codigo: 'CABA' },
      update: {},
      create: { nombre: 'CABA', codigo: 'CABA' },
    }),
  ]);

  // Sucursales
  await prisma.sucursal.upsert({
    where: { nombre: 'Sucursal Centro' },
    update: {},
    create: {
      nombre: 'Sucursal Centro',
      provinciaId: provincias[1].id,
      apiKey: 'test-api-key-001',
    },
  });

  // Planes
  await Promise.all([
    prisma.plan.upsert({
      where: { nombre_canal: { nombre: 'BNPL APP Estándar', canal: 'APP' } },
      update: {},
      create: {
        nombre: 'BNPL APP Estándar',
        canal: 'APP',
        tnaAnual: new Decimal('0.2500'),
        cuotasMin: 3,
        cuotasMax: 12,
        montoMin: new Decimal('1000'),
        montoMax: new Decimal('1000000'),
        tipoAmortizacion: 'FRANCES',
      },
    }),
    prisma.plan.upsert({
      where: { nombre_canal: { nombre: 'PP APP Estándar', canal: 'APP' } },
      update: {},
      create: {
        nombre: 'PP APP Estándar',
        canal: 'APP',
        tnaAnual: new Decimal('0.2800'),
        cuotasMin: 12,
        cuotasMax: 60,
        montoMin: new Decimal('5000'),
        montoMax: new Decimal('5000000'),
        tipoAmortizacion: 'FRANCES',
      },
    }),
  ]);

  // Admin BO
  await prisma.usuarioBO.upsert({
    where: { email: 'admin@credicore.com' },
    update: {},
    create: {
      email: 'admin@credicore.com',
      password: '$2b$10$placeholder',
      nombre: 'Admin',
      rol: 'SUPER_ADMIN',
    },
  });

  console.log('✅ Seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
