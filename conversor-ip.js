// Elementos da página
const formulario = document.getElementById('ip-form');
const campoIp = document.getElementById('ip-input');
const mensagem = document.getElementById('ip-status');
const resultados = document.getElementById('ip-results');

const saidaDecimal = document.getElementById('out-dec');
const saidaInteiro = document.getElementById('out-int');
const saidaBinario = document.getElementById('out-bin');
const saidaHex = document.getElementById('out-hex');
const saidaHexCompacto = document.getElementById('out-hex-compact');


// Conversões de um octeto (número de 0 a 255)
function paraBinario(numero) {
  return numero.toString(2).padStart(8, '0'); // 5 -> "00000101"
}

function paraHex(numero) {
  return numero.toString(16).toUpperCase().padStart(2, '0'); // 5 -> "05"
}


// Confere o IP digitado. Retorna uma mensagem de erro, ou null se estiver tudo certo.
function validarIp(texto) {
  const partes = texto.trim().split('.');

  if (partes.length !== 4) {
    return 'O endereço precisa ter exatamente 4 octetos separados por ponto.';
  }

  for (let i = 0; i < partes.length; i++) {
    const parte = partes[i];
    const posicao = i + 1;

    if (!/^\d{1,3}$/.test(parte)) {
      return `O octeto ${posicao} ("${parte}") não é um número válido.`;
    }
    if (Number(parte) > 255) {
      return `O octeto ${posicao} (${parte}) passa de 255.`;
    }
  }

  return null;
}


// Mostra os resultados na tela
function mostrarResultados(octetos) {
  // Valor inteiro de 32 bits: cada octeto "anda" 8 bits para a esquerda (x 256)
  const inteiro = octetos.reduce((total, octeto) => total * 256 + octeto, 0);

  saidaDecimal.textContent = octetos.join('.');
  saidaInteiro.textContent = inteiro.toLocaleString('pt-BR');
  saidaBinario.textContent = octetos.map(paraBinario).join('.');
  saidaHex.textContent = octetos.map(paraHex).join('.');
  saidaHexCompacto.textContent = '0x' + octetos.map(paraHex).join('');
}


// Lê o campo, valida e atualiza a página
function converter() {
  const erro = validarIp(campoIp.value);
  const valido = erro === null;

  mensagem.textContent = valido ? 'Endereço válido.' : erro;
  mensagem.className = valido ? 'converter-status ok' : 'converter-status error';
  campoIp.parentElement.classList.toggle('invalid', !valido);
  resultados.classList.toggle('is-stale', !valido);

  if (valido) {
    const octetos = campoIp.value.trim().split('.').map(Number);
    mostrarResultados(octetos);
  }
}


// Copia o texto de um resultado e troca o ícone por um "check" por um instante
function copiar(botao) {
  const texto = document.getElementById(botao.dataset.copy).textContent;
  const icone = botao.querySelector('i');

  navigator.clipboard.writeText(texto).then(() => {
    icone.className = 'fa-solid fa-check';
    setTimeout(() => (icone.className = 'fa-regular fa-copy'), 1400);
  });
}


// Eventos
formulario.addEventListener('submit', evento => {
  evento.preventDefault();
  converter();
});

campoIp.addEventListener('input', converter);

document.querySelectorAll('[data-ip]').forEach(botao => {
  botao.addEventListener('click', () => {
    campoIp.value = botao.dataset.ip;
    converter();
  });
});

document.querySelectorAll('[data-copy]').forEach(botao => {
  botao.addEventListener('click', () => copiar(botao));
});

converter();
