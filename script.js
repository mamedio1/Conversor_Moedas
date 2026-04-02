// Seleciona o botão de conversão pelo nome da classe
const convertButton = document.querySelector('.convert-button');

// Seleciona o select de moeda de destino pelo id específico
const currencySelect = document.querySelector('#to-currency');

// Define a função principal que realiza a conversão de moeda
function convertValues() {

    // Captura o valor numérico digitado pelo usuário no input
    const inputCurrencyValue = document.querySelector('.input-currency').value;

    // Seleciona o parágrafo que exibe o valor original em Real
    const currencyValueToConvert = document.querySelector('.currency-value-to-convert');

    // Seleciona o parágrafo que exibe o valor já convertido na moeda de destino
    const currencyValueConverted = document.querySelector('.currency-value');

    // Taxa de câmbio fixa: 1 Dólar equivale a R$ 5,20
    const dolarToday = 5.2;

    // Taxa de câmbio fixa: 1 Euro equivale a R$ 6,20
    const euroToday = 6.2;

    // Verifica se a moeda de destino selecionada no select é o Dólar
    if (currencySelect.value === 'dolar') {

        // Divide o valor em BRL pela taxa do dólar e formata no padrão americano (ex: $1,923.08)
        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',  // Aplica formatação monetária com símbolo
            currency: 'USD'     // Define o tipo de moeda como Dólar Americano
        }).format(inputCurrencyValue / dolarToday);
    }

    // Verifica se a moeda de destino selecionada no select é o Euro
    if (currencySelect.value === 'euro') {

        // Divide o valor em BRL pela taxa do euro e formata no padrão alemão (ex: 1.923,08 €)
        currencyValueConverted.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',  // Aplica formatação monetária com símbolo
            currency: 'EUR'     // Define o tipo de moeda como Euro
        }).format(inputCurrencyValue / euroToday);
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
    if (currencySelect.value === 'dolar') {
        currencyName.innerHTML = 'Dólar Americano';
        currencyImg.src = './assets/dolar.png';
    }

    // Se Euro selecionado: atualiza o texto e a imagem para Euro
    if (currencySelect.value === 'euro') {
        currencyName.innerHTML = 'Euro';
        currencyImg.src = './assets/euro.png';
    }

    // Recalcula e exibe os valores convertidos com a nova moeda selecionada
    convertValues();
}

// Escuta o evento de mudança no select e dispara changeCurrency()
currencySelect.addEventListener('change', changeCurrency);

// Escuta o clique no botão Converter e dispara convertValues()
// Mantido fora de qualquer função para registrar o listener apenas uma vez
convertButton.addEventListener('click', convertValues);