
var initialized = false;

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

  window.addEventListener('DOMContentLoaded', () => {
  // Observa o DOM até o botão do chat ser criado
  const observer = new MutationObserver(() => {
    const barra = document.querySelector('.barradepesquisa');
    const botaoScript = document.querySelector('#click-plug-to-support');
    const imagemAntiga = document.querySelector('.barradepesquisa button img');

    // Quando a barra e o botão do chat existirem
    if (barra && botaoScript) {
      // Remove a imagem antiga se existir
      if (imagemAntiga && imagemAntiga.parentElement) {
        imagemAntiga.parentElement.remove();
      }

      // Remove a posição fixa do botão flutuante
      botaoScript.style.position = 'static';
      botaoScript.style.margin = '0';
      botaoScript.style.top = '1px';
      botaoScript.style.width = '45px';
      botaoScript.style.height = '45px';
      botaoScript.style.minWidth = '45px';
      botaoScript.style.minHeight = '45px';
      botaoScript.style.borderRadius = '50%';
      botaoScript.style.backgroundColor = '#007bff';
      botaoScript.style.border = 'none';
      botaoScript.style.display = 'flex';
      botaoScript.style.alignItems = 'center';
      botaoScript.style.justifyContent = 'center';
      botaoScript.style.cursor = 'pointer';
      botaoScript.style.boxShadow = 'none';
      botaoScript.style.zIndex = '10';
      botaoScript.style.transition = 'background-color 0.3s ease';

      // Efeito hover
      botaoScript.addEventListener('mouseenter', () => {
        botaoScript.style.backgroundColor = '#0056b3';
      });
      botaoScript.addEventListener('mouseleave', () => {
        botaoScript.style.backgroundColor = '#007bff';
      });

      // Insere o botão do chat no final da barra de pesquisa
      barra.appendChild(botaoScript);

      // Para de observar depois de mover
      observer.disconnect();
    }
  });

  // Observa todo o body até o botão ser criado pelo script GPT Maker
  observer.observe(document.body, { childList: true, subtree: true });
});