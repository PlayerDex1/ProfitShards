// Debug do MapPlanner - Verificar por que não está salvando no feed
console.log('🔍 DEBUG DO MAPPLANNER');
console.log('=====================');

// Verificar se o usuário está autenticado
const checkAuth = () => {
  const user = localStorage.getItem('ps_user');
  const session = document.cookie.includes('ps_session=');
  
  console.log('🔐 Status de Autenticação:', {
    user: user ? 'Logado' : 'Não logado',
    userData: user,
    session: session ? 'Ativa' : 'Inativa',
    cookies: document.cookie
  });
  
  return { user: !!user, session };
};

// Verificar se há dados no MapPlanner
const checkMapPlannerData = () => {
  const history = localStorage.getItem('worldshards-history');
  const parsedHistory = history ? JSON.parse(history) : [];
  
  console.log('🗺️ Dados do MapPlanner:', {
    hasHistory: !!history,
    historyLength: parsedHistory.length,
    lastEntry: parsedHistory[0] || null,
    recentEntries: parsedHistory.slice(0, 3)
  });
  
  return parsedHistory;
};

// Verificar se há chamadas para a API
const checkAPICalls = () => {
  console.log('🌐 Verificando chamadas de API...');
  
  // Interceptar fetch para ver chamadas
  const originalFetch = window.fetch;
  let apiCalls = [];
  
  window.fetch = function(...args) {
    const url = args[0];
    if (typeof url === 'string' && url.includes('/api/')) {
      console.log('📡 Chamada de API interceptada:', {
        url,
        method: args[1]?.method || 'GET',
        timestamp: new Date().toISOString()
      });
      apiCalls.push({ url, method: args[1]?.method || 'GET', timestamp: Date.now() });
    }
    return originalFetch.apply(this, args);
  };
  
  return apiCalls;
};

// Executar verificações
const authStatus = checkAuth();
const history = checkMapPlannerData();
const apiCalls = checkAPICalls();

console.log('\n📊 RESUMO DO DEBUG:');
console.log('==================');
console.log('✅ Usuário autenticado:', authStatus.user);
console.log('✅ Sessão ativa:', authStatus.session);
console.log('✅ Histórico disponível:', history.length > 0);
console.log('✅ Última entrada:', history[0]?.timestamp ? new Date(history[0].timestamp).toLocaleString() : 'Nenhuma');

// Verificar se há problemas específicos
if (!authStatus.user) {
  console.log('❌ PROBLEMA: Usuário não está logado');
} else if (!authStatus.session) {
  console.log('❌ PROBLEMA: Sessão não está ativa');
} else if (history.length === 0) {
  console.log('❌ PROBLEMA: Nenhuma entrada no histórico');
} else {
  console.log('✅ Tudo parece estar funcionando. O problema pode estar na lógica de salvamento.');
}

// Monitorar próximas chamadas de API
console.log('\n👀 Monitorando chamadas de API...');
console.log('Faça uma run no MapPlanner para ver se a API é chamada.');