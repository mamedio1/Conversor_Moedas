// Seleciona o botão de conversão pelo nome da classe
const convertButton = document.querySelector('.convert-button');

// Seleciona o select de moeda de destino pelo id específico
const currencySelect = document.querySelector('#to-currency');

// Define a função principal que realiza a conversão de moeda
const convertValues = async () => {

    // Captura o valor numérico digitado pelo usuário no input
    const inputCurrencyValue = document.querySelector('.input-currency').value;

    // Seleciona o parágrafo que exibe o valor original em Real
    const currencyValueToConvert = document.querySelector('.currency-value-to-convert');

    // Seleciona o parágrafo que exibe o valor já convertido na moeda de destino
    const currencyValueConverted = document.querySelector('.currency-value');

    const data = await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,GBP-BRL,BTC-BRL").then(response => response.json());
    console.log(data);
    const dolarToday = data.USDBRL.high;
    const euroToday = data.EURBRL.high;
    const libraToday = data.GBPBRL.high;
    const bitcoinToday = data.BTCBRL.high;



    // Taxa de câmbio fixa: 1 Dólar equivale a R$ 5,20
    //const dolarToday = 5.2;
    //const euroToday = 6.2;
    //const libraToday = 6.8;
    //const bitcoinToday = 344671.61;

    // Verifica se a moeda de destino selecionada no select é o Dólar
    if (currencySelect.value == 'dolar') {

        // Divide o valor em BRL pela taxa do dólar e formata no padrão americano (ex: $1,923.08)
        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',  // Aplica formatação monetária com símbolo
            currency: 'USD'     // Define o tipo de moeda como Dólar Americano
        }).format(inputCurrencyValue / dolarToday);
    }

    // Verifica se a moeda de destino selecionada no select é o Euro
    if (currencySelect.value == 'euro') {

        // Divide o valor em BRL pela taxa do euro e formata no padrão alemão (ex: 1.923,08 €)
        currencyValueConverted.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',  // Aplica formatação monetária com símbolo
            currency: 'EUR'     // Define o tipo de moeda como Euro
        }).format(inputCurrencyValue / euroToday);
    }

    if (currencySelect.value == 'libra') {

        // Divide o valor em BRL pela taxa do euro e formata no padrão alemão (ex: 1.923,08 €)
        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',  // Aplica formatação monetária com símbolo
            currency: 'GBP'     // Define o tipo de moeda como Libra Esterlina
        }).format(inputCurrencyValue / libraToday);
    }

    if (currencySelect.value == 'bitcoin') {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BTC',           
            maximumFractionDigits: 8  // Bitcoin usa até 8 casas (1 satoshi = 0,00000001 BTC)
        }).format(inputCurrencyValue / bitcoinToday);
    }


    // Formata e exibe o valor original digitado como Real Brasileiro (ex: R$ 10.000,00)
    currencyValueToConvert.innerHTML = new Intl.NumberFormat('pt-BR', {
        style: 'currency',  // Aplica formatação monetária com símbolo
        currency: 'BRL'     // Define o tipo de moeda como Real Brasileiro
    }).format(inputCurrencyValue);
}

// Define a função que atualiza nome e imagem da moeda ao trocar o select
function changeCurrency() {

    // Seleciona o parágrafo do nome da moeda pelo id (corrigido: # em vez de .)
    const currencyName = document.querySelector('#currency-name');

    // Seleciona a imagem da moeda de destino pela classe
    const currencyImg = document.querySelector('.currency-img');

    // Se Dólar selecionado: atualiza o texto e a imagem para Dólar
    if (currencySelect.value == 'dolar') {
        currencyName.innerHTML = 'Dólar Americano';
        currencyImg.src = './assets/dolar.png';
    }

    // Se Euro selecionado: atualiza o texto e a imagem para Euro
    if (currencySelect.value == 'euro') {
        currencyName.innerHTML = 'Euro';
        currencyImg.src = './assets/euro.png';
    }

    if (currencySelect.value == 'libra') {
        currencyName.innerHTML = 'Libra Esterlina';
        currencyImg.src = './assets/libra.png';
    }

    if (currencySelect.value == 'bitcoin') {
        currencyName.innerHTML = 'Bitcoin';
        currencyImg.src = './assets/bitcoin.png';
    }

    // Recalcula e exibe os valores convertidos com a nova moeda selecionada
    convertValues();
}

// Escuta o evento de mudança no select e dispara changeCurrency()
currencySelect.addEventListener('change', changeCurrency);

// Escuta o clique no botão Converter e dispara convertValues()
// Mantido fora de qualquer função para registrar o listener apenas uma vez
convertButton.addEventListener('click', convertValues);


/* const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

function animRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animRing);
}
animRing();

// Nav scroll
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => observer.observe(el)); */
