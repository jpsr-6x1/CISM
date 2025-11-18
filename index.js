const openBtn = document.getElementById('openChat');
const closeBtn = document.getElementById('closeChat');
const chatWindow = document.getElementById('chatWindow');
const backBtn = document.getElementById('backBtn');

// Abrir janela do chat
openBtn.addEventListener('click', () => {
  chatWindow.style.display = 'flex';
  openBtn.style.display = 'none';
});

// Fechar janela do chat (fechar com "X")
closeBtn.addEventListener('click', () => {
  chatWindow.style.display = 'none';
  openBtn.style.display = 'block';
});

// Voltar (mesma função do fechar)
backBtn.addEventListener('click', () => {
  chatWindow.style.display = 'none';
  openBtn.style.display = 'block';
});

// O código anterior que manipulava o DOM para mover o botão externo (GPT Maker) foi removido 
// para simplificar e focar na nova estrutura de design.