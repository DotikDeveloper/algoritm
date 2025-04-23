const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let inputLines = [];
let lineCount = 0;
let n;
let arr = [];

rl.on('line', (line) => {
    inputLines.push(line);
    lineCount++;
    if (lineCount === 2) {
        rl.close();
    }
});

rl.on('close', () => {
    n = parseInt(inputLines[0]);
    arr = inputLines[1].split(' ').map(Number);
    
    const count = countValidPairs(n, arr);
    console.log(count);
});

function countValidPairs(n, arr) {
    const remainderCount = new Array(200).fill(0);
    
    // Подсчитываем количество элементов для каждого остатка от деления на 200
    for (const num of arr) {
        const remainder = num % 200;
        remainderCount[remainder]++;
    }
    
    let totalPairs = 0;
    
    // Для каждого остатка вычисляем количество пар C(k, 2) = k * (k - 1) / 2
    for (const count of remainderCount) {
        if (count >= 2) {
            totalPairs += count * (count - 1) / 2;
        }
    }
    
    return totalPairs;
}

//Объяснение
//Чтение входных данных: Считываем размер массива n и сам массив arr.
//Подсчет остатков: Создаем массив remainderCount длиной 200 (по количеству возможных остатков от 0 до 199) и заполняем его нулями. Затем для каждого элемента массива вычисляем его остаток от деления на 200 и увеличиваем соответствующий счетчик в remainderCount.
//Вычисление количества пар: Для каждого остатка r от 0 до 199, если количество элементов с этим остатком count больше или равно 2, вычисляем количество пар как count * (count - 1) / 2 и добавляем это значение к общему количеству пар totalPairs.
//Вывод результата: Выводим общее количество найденных пар.
//Этот подход эффективен, так как использует линейное время O(n) для подсчета остатков и константное время O(200) для вычисления количества пар, что в целом дает временную сложность O(n).