function generateNumber() {
    const min = parseInt(document.getElementById('input-min').value);
    const max = parseInt(document.getElementById('input-max').value);

    // Validação
    if (isNaN(min) || isNaN(max)) {
        alert('Preencha os dois campos!');
        return;
    }
    if (min >= max) {
        alert('O primeiro número deve ser menor que o segundo!');
        return;
    }

    const result = Math.floor(Math.random() * (max - min + 1)) + min;

    document.getElementById('resultado').innerText = 'Resultado: ' + result;
}