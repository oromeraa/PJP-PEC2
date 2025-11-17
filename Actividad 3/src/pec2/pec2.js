// --------------------------------------------------------------------------------
// EXERCISE 1
// --------------------------------------------------------------------------------
export function generatePassword(options = {}) { // no puedo pasar los argumento por defecto por aquí por estar dentro de un objeto

    // debe ser un objeto válido (no null). En caso de no serlo, se debe lanzar un Error
    if (typeof options !== 'object' || options === null) {
        throw new Error('Options must be an object');
    }

    // todas ellas deben tener valor por defecto = 1
    const upperCount  = (options.uppercase === undefined) ? 1 : options.uppercase;
    const lowerCount  = (options.lowercase === undefined) ? 1 : options.lowercase;
    const numberCount = (options.numbers   === undefined) ? 1 : options.numbers;
    const symbolCount = (options.symbols   === undefined) ? 1 : options.symbols;

    // deben ser números no negativos. En caso de no serlo, se debe lanzar un Error
    if (upperCount < 0) {
        throw new Error('Uppercase count must be a non-negative number');
    }
    if (lowerCount < 0) {
        throw new Error('Lowercase count must be a non-negative number');
    }
    if (numberCount < 0) {
        throw new Error('Numbers count must be a non-negative number');
    }
    if (symbolCount < 0) {
        throw new Error('Symbols count must be a non-negative number');
    }

    // La longitud debe estar entre 4 y 128 caracteres. En caso de no serlo, se debe lanzar un Error
    const length = upperCount + lowerCount + numberCount + symbolCount;
    if (length < 4 || length > 128) {
        throw new Error('Length must be a number between 4 and 128');
    }

    // Conjuntos de caracteres a utilizar:
    const upperSet  = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerSet  = 'abcdefghijklmnopqrstuvwxyz';
    const numberSet = '0123456789';
    const symbolSet = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    // contraseñas aleatorias basadas en los criterios especificados
    let password = [];

    function getRandomIndexes(set, count) {
        const indexes = [];
        for (let i = 0; i < count; i++) {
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
    // calcular tamaño de la matrix cuadrada de mxm
    const m = 2 * n + 1;
    
    // matrix mxm en blanco
    let matrix = [];
    for (let i = 0; i < m; i++) {
        let row = [];
        for (let j = 0; j < m; j++) {
            row.push(' ');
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
            matrix[i][col] = '█';
        }
        // dibujar columna derecha de C invertida
        for (let row = startY; row <= endY; row++) {
            matrix[row][endY] = '█';
        }
        // dibujar fila inferior de C invertida
        for (let col = endY; col >= endX; col--) {
            matrix[endY][col] = '█';
        }
    }
    
    // dibujar uniones de C invertidas
    for (let i = 0; i <= n; i+=2) {
        let startY = i + 3;
        let endY = m - 2 - i;
        for (let row = startY; row <= endY; row++) {
            matrix[row][i] = '█';        
        }
    }

    // convertir filas a string
    let result = [];
    for (let i = 0; i < m; i++) {
        result.push(matrix[i].join(''));
    }

    return result;            
}

// --------------------------------------------------------------------------------
// EXERCISE 3
// --------------------------------------------------------------------------------
export class LibraryItem {
    constructor(id, title) {
        // validamos si instanciamos directamente (sin ningún argumento)
        if (new.target === LibraryItem) {
            throw new Error('Cannot instantiate abstract class LibraryItem directly');
        }    
        this.id = id;
        this.title = title;    
    }

    info() {
        return `Id: ${this.id}. Title: ${this.title}`;
    }
}

export class Book extends LibraryItem {
    constructor(id, title, author) {
        super(id, title);
        this.author = author;
        this.units = [];
    }

    addUnit(unitId, condition = 'good') {
        if(this.units.find(unit => unit.unitId === unitId)) {
            throw new Error(`Unit with id ${unitId} already exists`);
        } 
        const newUnit = new BookUnit(unitId, this, condition);
        this.units.push(newUnit);
        return newUnit;
    }

    removeUnit(unitId) {
        if(this.getUnitById(unitId) === undefined) {
            throw new Error('Unit not found');
        }

        if(!this.getUnitById(unitId).isAvailable()) {
            throw new Error('Cannot remove unit that is not available');
        }

        return this.units.pop(unitId);
    }

    get totalUnits() {
        return this.units.length;
    }

    get availableUnits() {
        return this.units.filter(unit => unit.isAvailable()).length;
    }

    get borrowedUnits() {
        return this.units.filter(unit => unit.status === 'borrowed').length;
    }

    get maintenanceUnits() {
        return this.units.filter(unit => unit.status === 'maintenance').length;
    }

    getAvailableUnit() {
        return this.units.find(unit => unit.isAvailable());
    }

    getUnitById(unitId) {
        return this.units.find(unit => unit.unitId === unitId);
    }

    info() {
        return `Id: ${this.id}. Title: ${this.title}. Author: ${this.author}. Units: ${this.availableUnits}/${this.totalUnits} available.`
    }
}

export class BookUnit extends LibraryItem{
    constructor(unitId, book, condition = 'good') {
        super(`${book.id}-${unitId}`, book.title);
        this.unitId = unitId;
        this.book = book;
        this.condition = condition;
        this.status = 'available';
    }

    isAvailable() {
        return (this.status === 'available');
    }

    isConditionGoodOrFair() {
        return (this.condition === 'good' || this.condition === 'fair');
    }

    isAvailableForBorrow() {
        return (this.isAvailable() && this.isConditionGoodOrFair());
    }

    borrowUnit() {
        if (!this.isAvailableForBorrow()) {
            throw new Error(`Unit ${this.book.id} is not available for borrow (Status: ${this.status}, Condition: ${this.condition})`);
        }
        this.status = 'borrowed';
    }

    returnUnit(newCondition = null) {
        if (this.status !== 'borrowed') {
            throw new Error(`Unit ${this.book.id} is not borrowed (Status: ${this.status})`);
        }
        this.updateConditionAndStatus(newCondition);
    }

    maintenanceUnit(newCondition = null) {
        if (this.status !== 'maintenance') {
            throw new Error(`Unit ${this.book.id} is not in maintenance`);
        }
        this.updateConditionAndStatus(newCondition);
    }

    updateConditionAndStatus(newCondition) {
        if(newCondition !== null) {
            this.condition = newCondition;
        }
        if (this.isConditionGoodOrFair()) {
            this.status = 'available';
        } else {
            this.status = 'maintenance';
        }
    }

    info() {
        return `Id: ${this.id}, BookId: ${this.book.id}, Status: ${this.status}, Condition: ${this.condition}`;
    }
}

export class User {
    constructor(idUser, name) {
        this.idUser = idUser;
        this.name = name;
        this.active = true;
    }

    updateName(newName) {
        this.name = newName;
    }
    
    deactivate() {
        this.active = false;
    }

    activate() {
        this.active = true;
    }

    info() {
        return `Id user: ${this.idUser}. Name: ${this.name}. Active: ${this.active ? 'Yes' : 'No'}`;
    }
}

export class Loan {
    constructor(idLoan, user, bookUnit) {
        if(!bookUnit.isAvailableForBorrow()) {
            throw new Error(`BookUnit ${bookUnit.unitId} is not available for loan.`);
        }
        this.idLoan = idLoan;
        this.user = user;
        this.bookUnit = bookUnit;
        this.loanDate = new Date();
        this.returnDate = null;
        this.returned = false;

        this.bookUnit.borrowUnit();
    }

    returnLoan(newCondition = null) {
        // el enunciado y la salida válida del test no coinciden en el mensaje de error. Se ha modificado para que coincida con el test
        if(this.returned) {
            throw new Error(`Loan ${this.idLoan} already returned.`);
        }
        this.bookUnit.returnUnit(newCondition);        
        this.returnDate = new Date();
        this.returned = true;
    }

    info() {
        return `LoanId: ${this.idLoan}, User: ${this.user.name}, BookUnit: ${this.bookUnit.unitId}, Returned: ${this.returned ? 'Yes' : 'No'}`;
    }
}

// --------------------------------------------------------------------------------
// EXERCISE 4
// --------------------------------------------------------------------------------
export class Library {
    constructor
}

// --------------------------------------------------------------------------------
// EXERCISE 5
// --------------------------------------------------------------------------------
export function Movie() {

}