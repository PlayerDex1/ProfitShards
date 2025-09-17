// Teste de integração do feed
// Simula uma chamada do MapPlanner para verificar se está salvando no feed

console.log('🧪 TESTE DE INTEGRAÇÃO DO FEED');
console.log('===============================');

// Simular dados que o MapPlanner enviaria
const testData = {
  type: 'mapdrops',
  data: {
    mapSize: 'medium',
    tokensDropped: 1500,
    luck: 800,
    level: 'II',
    tier: 'II', 
    charge: 4,
    timestamp: Date.now()
  }
};

console.log('📦 Dados de teste:', testData);

// Verificar se a API está acessível
fetch('/api/user/save-calculation', {
  method: 'POST',
  credentials: 'include',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(testData)
})
.then(response => {
  console.log('📡 Resposta da API:', {
    status: response.status,
    ok: response.ok,
    statusText: response.statusText
  });
  return response.json();
})
.then(data => {
  console.log('📊 Dados retornados:', data);
  
  if (data.success) {
    console.log('✅ Teste bem-sucedido!');
  } else {
    console.log('❌ Teste falhou:', data.error);
  }
})
.catch(error => {
  console.error('❌ Erro na requisição:', error);
});

// Verificar feed atual
console.log('\n🔍 Verificando feed atual...');
fetch('/api/feed/activity-stream')
.then(response => response.json())
.then(data => {
  console.log('📊 Feed atual:', {
    totalRuns: data.runs?.length || 0,
    latestRun: data.runs?.[0] || null,
    cached: data.cached
  });
  
  if (data.runs && data.runs.length > 0) {
    const latest = data.runs[0];
    const timeDiff = Date.now() - latest.timestamp;
    const minutesAgo = Math.floor(timeDiff / (1000 * 60));
    console.log(`⏰ Última run: ${minutesAgo} minutos atrás`);
  }
})
.catch(error => {
  console.error('❌ Erro ao verificar feed:', error);
});