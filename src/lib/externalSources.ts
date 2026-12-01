export async function getStoreProducts(limit = 12) {
  const res = await fetch(`https://dummyjson.com/products?limit=${limit}`);
  const data = await res.json();
  return data.products || [];
}

export async function askWorldAI(prompt: string, provider: string = "claude") {
  // Simulare API pentru demo functional
  await new Promise(resolve => setTimeout(resolve, 800));
  return `AI (${provider}): Analiza pentru "${prompt}" a fost generată cu succes folosind resurse scalabile.`;
}