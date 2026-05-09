import React from 'react';
import Layout from '../components/Layout';

export default function Home() {
  return (
    <Layout>
      <div className="space-y-4">
        <h2 className="text-3xl font-bold">Dashboard</h2>
        <p className="text-gray-600">Bienvenido a Credicore - Motor de Créditos</p>
        <div className="grid grid-cols-4 gap-4 mt-8">
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-lg">Créditos</h3>
            <p className="text-2xl font-bold mt-2">-</p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg border border-green-200">
            <h3 className="font-semibold text-lg">Usuarios</h3>
            <p className="text-2xl font-bold mt-2">-</p>
          </div>
          <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
            <h3 className="font-semibold text-lg">Planes</h3>
            <p className="text-2xl font-bold mt-2">-</p>
          </div>
          <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
            <h3 className="font-semibold text-lg">Comercios</h3>
            <p className="text-2xl font-bold mt-2">-</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
