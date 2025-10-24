function calcularRegraDeTres() {
    const a = parseFloat(document.getElementById('a').value);
    const b = parseFloat(document.getElementById('b').value);
    const c = parseFloat(document.getElementById('c').value);
    const resultadoDiv = document.getElementById('resultado');
    
    // Validação
    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        resultadoDiv.innerHTML = '<span class="erro">Por favor, insira valores numéricos válidos.</span>';
        return;
    }
    if (a === 0) {
        resultadoDiv.innerHTML = '<span class="erro">O valor de a não pode ser zero (divisão por zero).</span>';
        return;
    }
    
    // Cálculo
    const d = (b * c) / a;
    resultadoDiv.innerHTML = `O valor de d é: <strong>${d.toFixed(2)}</strong>`;
}