import React, { useState, useEffect } from 'react';
import { ShoppingCart, Brain, Loader2, Package } from 'lucide-react';
import { getStoreProducts, askWorldAI } from './lib/externalSources';

export default function App() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [aiResponse, setAiResponse] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    getStoreProducts().then(data => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  const handleAsk = async () => {
    setAiLoading(true);
    const res = await askWorldAI("Recomandă un produs bun pentru eficiență");
    setAiResponse(res);
    setAiLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <header className="max-w-6xl mx-auto flex justify-between items-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900">Alexandru Store AI</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <ShoppingCart size={20} /> Coș (0)
        </button>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2">
          {loading ? (
            <div className="flex justify-center p-20"><Loader2 className="animate-spin" /></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {products.map((p) => (
                <div key={p.id} className="bg-white p-4 rounded-xl shadow-sm border">
                  <img src={p.thumbnail} alt={p.title} className="w-full h-40 object-cover rounded-lg mb-4" />
                  <h3 className="font-bold">{p.title}</h3>
                  <p className="text-blue-600">${p.price}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        <aside className="bg-white p-6 rounded-xl shadow-sm border h-fit sticky top-8">
          <div className="flex items-center gap-2 mb-4">
            <Brain className="text-purple-600" />
            <h2 className="font-bold text-xl">AI Advisor</h2>
          </div>
          <button onClick={handleAsk} className="w-full bg-purple-600 text-white p-2 rounded mb-4 hover:bg-purple-700">
            {aiLoading ? "Se generează..." : "Întreabă AI"}
          </button>
          <div className="p-4 bg-gray-100 rounded-lg text-sm text-gray-700">
            {aiResponse || "Aștept input pentru consultanță..."}
          </div>
        </aside>
      </main>
    </div>
  );
}