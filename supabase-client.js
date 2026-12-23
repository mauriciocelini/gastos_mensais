window.db = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_PUBLISHABLE_KEY);
window.sair = async function () { await window.db.auth.signOut(); location.href = 'auth.html'; };
const appNav = document.querySelector('.side-nav');
if (appNav && !appNav.querySelector('[data-logout]')) { const link=document.createElement('a');link.href='#';link.dataset.logout='';link.textContent='Sair';link.onclick=e=>{e.preventDefault();window.sair();};appNav.append(link); }
window.requireApprovedUser = async function () {
  const { data: { user } } = await window.db.auth.getUser();
  if (!user) { location.href = 'auth.html'; return null; }
  const { data: profile, error } = await window.db.from('profiles').select('approved').eq('id', user.id).single();
  if (error || !profile?.approved) {
    document.body.innerHTML = `<main style="font:16px system-ui;max-width:620px;margin:12vh auto;padding:24px;color:#edf5ef;background:#17221c;border-radius:16px"><h1>Acesso pendente</h1><p>Sua conta ainda precisa ser aprovada. Quando isso acontecer, entre novamente.</p><button id="sair">Sair</button></main>`;
    document.getElementById('sair').onclick = async () => { await window.db.auth.signOut(); location.href = 'auth.html'; };
    return null;
  }
  return user;
};
