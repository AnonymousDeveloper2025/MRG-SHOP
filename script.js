/* ===================================================================
   MRG SHOP — script.js
   Diamantes em emoji 💎 (fundo flutuante + spinners de carregamento)
   ============================================================== */

/* injeta N diamantes 💎 flutuando no fundo, com trajetorias/tamanhos aleatorios */
function gerarDiamantesFundo(qtd = 16){
  const wrap = document.getElementById('diamonds');
  if(!wrap) return;
  for(let i = 0; i < qtd; i++){
    const d = document.createElement('div');
    d.className = 'diamond';
    d.textContent = '💎';
    const tamanho = 14 + Math.random() * 22;
    const esquerda = Math.random() * 100;
    const atraso = Math.random() * 14;
    const duracao = 10 + Math.random() * 10;
    const deriva = (Math.random() * 80 - 40).toFixed(0) + 'px';
    d.style.left = esquerda + 'vw';
    d.style.fontSize = tamanho + 'px';
    d.style.animationDelay = atraso + 's';
    d.style.animationDuration = duracao + 's';
    d.style.setProperty('--drift', deriva);
    wrap.appendChild(d);
  }
}

/* preenche qualquer elemento marcado com data-gem com o emoji 💎 (spinners e icones) */
function preencherGems(){
  document.querySelectorAll('[data-gem]').forEach(el => {
    el.textContent = '💎';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  gerarDiamantesFundo(16);
  preencherGems();
});
