import React from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<any[]>([]);

  React.useEffect(() => {
    const handleToast = (e: CustomEvent) => {
      const toast = { id: Date.now(), ...e.detail };
      setToasts((prev) => [...prev, toast]);
      setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== toast.id)), 5000);
    };

    window.addEventListener('credicore:toast' as any, handleToast);
    return () => window.removeEventListener('credicore:toast' as any, handleToast);
  }, []);

  return (
    <div>
      <nav className="bg-gray-800 text-white p-4">
        <h1 className="text-2xl font-bold">Credicore BO</h1>
      </nav>
      <main className="p-8">{children}</main>
      <div className="fixed bottom-4 right-4 space-y-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`p-4 rounded text-white ${
              toast.type === 'error' ? 'bg-red-500' : 'bg-green-500'
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </div>
  );
}
