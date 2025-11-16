// --------------------------------------------------------------------------------
// EXERCISE 1
// --------------------------------------------------------------------------------
export function generatePassword(options = {}) { // no puedo pasar los argumento por defecto por aquí

    // debe ser un objeto válido (no null). En caso de no serlo, se debe lanzar un Error
    if (typeof(options) !== 'object' || options === null) {
        throw new Error("Options must be an object");
    }

    // todas ellas deben tener valor por defecto = 1
    const upperCount  = (options.uppercase === undefined) ? 1 : options.uppercase;
    const lowerCount  = (options.lowercase === undefined) ? 1 : options.lowercase;
    const numberCount = (options.numbers   === undefined) ? 1 : options.numbers;
    const symbolCount = (options.symbols   === undefined) ? 1 : options.symbols;

    // deben ser números no negativos. En caso de no serlo, se debe lanzar un Error
    if (upperCount < 0) {
        throw new Error("Uppercase count must be a non-negative number");
    }
    if (lowerCount < 0) {
        throw new Error("Lowercase count must be a non-negative number");
    }
    if (numberCount < 0) {
        throw new Error("Numbers count must be a non-negative number");
    }
    if (symbolCount < 0) {
        throw new Error("Symbols count must be a non-negative number");
    }

    // La longitud debe estar entre 4 y 128 caracteres. En caso de no serlo, se debe lanzar un Error
    const length = upperCount + lowerCount + numberCount + symbolCount;
    if (length < 4 || length > 128) {
        throw new Error("Length must be a number between 4 and 128");
    }

    // Conjuntos de caracteres a utilizar:
    const upperSet  = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowerSet  = "abcdefghijklmnopqrstuvwxyz";
    const numberSet = "0123456789";
    const symbolSet = "!@#$%^&*()_+-=[]{}|;:,.<>?";

    // contraseñas aleatorias basadas en los criterios especificados
    let password = [];

    function getRandomIndexes(set, count) {
        const indexes = [];
        for (i = 0; i < count; i++) {
            let index = Math.floor(Math.random() * set.length);
            indexes.push(index);
        }
        return indexes;
    }
    // generar índices aleatorios
    const upperIndexes = getRandomIndexes(upperSet, upperCount);
    const lowerIndexes = getRandomIndexes(lowerSet, lowerCount);
    const numberIndexes = getRandomIndexes(numberSet, numberCount);
    const symbolIndexes = getRandomIndexes(symbolSet, symbolCount);

    // añadir carácteres a password
    upperIndexes.forEach(index => {
        password.push(upperSet[index]);
    });
    lowerIndexes.forEach(index => {
        password.push(lowerSet[index]);
    });
    numberIndexes.forEach(index => {
        password.push(numberSet[index]);
    }); 
    symbolIndexes.forEach(index => {
        password.push(symbolSet[index]);
    });

    // Desordenar los carácteres
    // https://www.ngeeks.com/javascript-avanzado-desordenar-un-array/
    password = password.sort(() => Math.random() - 0.5);
    password = password.join('');

    return password;
}


// --------------------------------------------------------------------------------
// EXERCISE 2
// --------------------------------------------------------------------------------
export function generateSpiral(n) {
    // matrix cuadrada m*m
    const m = 2 * n + 1;
    let spiral = [];
    // primera y última fila siempre completas
    let row = new Array(m).fill('█');

    spiral[0] = row.join('');
    spiral[m-1] = row.join('');
    

    return spiral;
            
}

// --------------------------------------------------------------------------------
// EXERCISE 3
// --------------------------------------------------------------------------------
export class LibraryItem {

}

export class Book {
  
}

export class BookUnit {
  
}

export class User {
 
}

export class Loan {
  
}

// --------------------------------------------------------------------------------
// EXERCISE 4
// --------------------------------------------------------------------------------
export class Library {

}

// --------------------------------------------------------------------------------
// EXERCISE 5
// --------------------------------------------------------------------------------
export function Movie() {

}