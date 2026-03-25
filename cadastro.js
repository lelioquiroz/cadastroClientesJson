// Base de dados cadastrada no JS
const dbCEP = {
    "01001000": {
        rua: "Praça da Sé",
        bairro: "Sé",
        cidade: "São Paulo",
        estado: "SP"
    },
    "20040002": {
        rua: "Rua Primeiro de Março",
        bairro: "Centro",
        cidade: "Rio de Janeiro",
        estado: "RJ"
    },
    "30140071": {
        rua: "Rua dos Timbiras",
        bairro: "Lourdes",
        cidade: "Belo Horizonte",
        estado: "MG"
    }
};

function consultarCEP() {
    const cep = document.getElementById('cepInput').value.replace(/\D/g, '');
    const resultDiv = document.getElementById('result');
    const errorDiv = document.getElementById('error');

    // Esconde resultados anteriores
    resultDiv.style.display = 'none';
    errorDiv.style.display = 'none';

    if (cep.length !== 8) {
        alert("CEP inválido. Digite 8 números.");
        return;
    }

    if (dbCEP[cep]) {
        // Preenche os campos
        document.getElementById('rua').innerText = dbCEP[cep].rua;
        document.getElementById('bairro').innerText = dbCEP[cep].bairro;
        document.getElementById('cidade').innerText = dbCEP[cep].cidade;
        document.getElementById('estado').innerText = dbCEP[cep].estado;
        resultDiv.style.display = 'block';
    } else {
        errorDiv.style.display = 'block';
    }
}