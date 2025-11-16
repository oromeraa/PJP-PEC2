function generateSpiral(n) {
    // calcular tamaño de la matrix cuadrada de M*M
    const m = 2 * n + 1;
    
    // matrix en blanco
    let matrix = [];
    for (let i = 0; i < m; i++) {
        let row = [];
        for (let j = 0; j < m; j++) {
            row.push(" ");
        }
        matrix.push(row);
    }

    // dibujar primero C invertidas
    for (let i = 0; i <= n; i+=2) {
        let startX = i - 2;
        let endX = startX + 2;

        // corregir iteración 0
        if (startX < 0) {
            startX = 0;
        }
        let startY = i;
        let endY = m - i - 1;


        // dibujar fila superior de C invertida
        for (let col = startX; col <= endY; col++) {
            matrix[i][col] = "█";
        }
        // dibujar columna derecha de C invertida
        for (let row = startY; row <= endY; row++) {
            matrix[row][endY] = "█";
        }
        // dibujar fila inferior de C invertida
        for (let col = endY; col >= endX; col--) {
            matrix[endY][col] = "█";
        }
    }
    
    // dibujar uniones de C invertidas
    for (let i = 0; i <= n; i+=2) {
        let startY = i + 3;
        let endY = m - 2 - i;
        for (let row = startY; row <= endY; row++) {
            matrix[row][i] = "█";        
        }
    }

    // convertir filas a string
    let result = [];
    for (let i = 0; i < m; i++) {
        result.push(matrix[i].join(""));
    }

    return result;
}

// Si estás usando este archivo para pruebas, asegúrate de imprimirlo así:
const espiral = generateSpiral(21);
for (let i = 0; i < espiral.length; i++) {
    console.log(espiral[i]);
}