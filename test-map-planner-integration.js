// Teste de integração do MapPlanner
// Simula exatamente o que o MapPlanner faz quando aplica uma run

console.log('🧪 TESTE DE INTEGRAÇÃO DO MAPPLANNER');
console.log('=====================================');

// Simular dados que o MapPlanner enviaria
const simulateMapPlannerRun = () => {
  const entry = {
    timestamp: Date.now(),
    mapSize: 'medium',
    tokensDropped: 1500,
    loads: 4, // charge
    totalLuck: 800,
    status: 'success',
    level: 'II',
    tier: 'II',
    charge: 4
  };
  
  console.log('📦 Dados da run simulada:', entry);
  
  // Simular appendMapDropEntry
  console.log('🔄 Simulando appendMapDropEntry...');
  
  // Verificar se o usuário está autenticado
  const user = localStorage.getItem('worldshards-current-user');
  console.log('👤 Usuário atual:', user);
  
  if (user && user !== 'guest') {
    console.log('✅ Usuário autenticado, simulando salvamento no servidor...');
    
    // Simular chamada para /api/user/save-calculation
    const runData = {
      type: 'mapdrops',
      data: entry
    };
    
    console.log('🌐 Enviando para /api/user/save-calculation:', runData);
    
    fetch('/api/user/save-calculation', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(runData)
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
        console.log('✅ Run salva com sucesso!');
        
        // Verificar se apareceu no feed
        setTimeout(() => {
          console.log('🔍 Verificando se apareceu no feed...');
          fetch('/api/feed/activity-stream')
          .then(response => response.json())
          .then(feedData => {
            console.log('📊 Feed atualizado:', {
              totalRuns: feedData.runs?.length || 0,
              latestRun: feedData.runs?.[0] || null
            });
            
            if (feedData.runs && feedData.runs.length > 0) {
              const latest = feedData.runs[0];
              const timeDiff = Date.now() - latest.timestamp;
              const minutesAgo = Math.floor(timeDiff / (1000 * 60));
              console.log(`⏰ Última run: ${minutesAgo} minutos atrás`);
              
              if (minutesAgo < 5) {
                console.log('✅ SUCESSO: Run apareceu no feed!');
              } else {
                console.log('❌ PROBLEMA: Run não apareceu no feed recentemente');
              }
            }
          })
          .catch(error => {
            console.error('❌ Erro ao verificar feed:', error);
          });
        }, 2000);
        
      } else {
        console.log('❌ Falha ao salvar run:', data.error);
      }
    })
    .catch(error => {
      console.error('❌ Erro na requisição:', error);
    });
    
  } else {
    console.log('❌ Usuário não autenticado, não será salvo no servidor');
  }
};

// Executar teste
simulateMapPlannerRun();