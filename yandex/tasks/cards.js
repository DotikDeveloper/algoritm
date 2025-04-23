const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let inputLines = [];
let lineCount = 0;
let n, k;
let cards = [];

rl.on('line', (line) => {
    inputLines.push(line);
    lineCount++;
    if (lineCount === 3) {
        rl.close();
    }
});

rl.on('close', () => {
    n = parseInt(inputLines[0]);
    k = parseInt(inputLines[1]);
    cards = inputLines[2].split(' ').map(Number);
    
    const maxSum = calculateMaxScore(n, k, cards);
    console.log(maxSum);
});

function calculateMaxScore(n, k, cards) {
    // Создаем префиксные суммы для левой и правой частей
    const prefixLeft = new Array(k + 1).fill(0);
    const prefixRight = new Array(k + 1).fill(0);
    
    for (let i = 1; i <= k; i++) {
        prefixLeft[i] = prefixLeft[i - 1] + cards[i - 1];
    }
    
    for (let i = 1; i <= k; i++) {
        prefixRight[i] = prefixRight[i - 1] + cards[n - i];
    }
    
    let maxSum = 0;
    // Перебираем все возможные комбинации l слева и (k - l) справа
    for (let l = 0; l <= k; l++) {
        const r = k - l;
        const currentSum = prefixLeft[l] + prefixRight[r];
        if (currentSum > maxSum) {
            maxSum = currentSum;
        }
    }
    
    return maxSum;
}

//Объяснение
//Чтение входных данных: Считываем количество карточек n, количество ходов k и массив чисел на карточках.
//Префиксные суммы:
//prefixLeft[i] хранит сумму первых i элементов массива cards.
//prefixRight[i] хранит сумму последних i элементов массива cards.
//Вычисление максимальной суммы: Для каждого возможного количества карточек, взятых слева (l от 0 до k), вычисляем сумму prefixLeft[l] + prefixRight[k - l] и находим максимальное значение.
//Вывод результата: Выводим максимальную сумму.
//Этот подход эффективен, так как использует префиксные суммы для быстрого вычисления сумм подмассивов, что позволяет решить задачу за линейное время O(n).