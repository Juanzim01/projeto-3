// models.js - simula armazenamento / modelo simples
const storageKey = 'entregaIII_usuarios';

function getUsuarios(){
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : [];
  } catch(e){
    console.error('Erro ao ler storage', e);
    return [];
  }
}

function addUsuario(usuario){
  const list = getUsuarios();
  list.push(usuario);
  localStorage.setItem(storageKey, JSON.stringify(list));
}

function clearUsuarios(){
  localStorage.removeItem(storageKey);
}
