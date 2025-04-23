const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let inputLines = [];
let lineCount = 0;
let n, m;
let matrix = [];

rl.on('line', (line) => {
    inputLines.push(line);
    lineCount++;
    if (lineCount === n + 1) {
        rl.close();
    }
});

rl.on('close', () => {
    const firstLine = inputLines[0].split(' ');
    n = parseInt(firstLine[0]);
    m = parseInt(firstLine[1]);
    
    for (let i = 1; i <= n; i++) {
        matrix.push(inputLines[i].split(' ').map(Number));
    }
    
    const longestPath = findLongestIncreasingPath(matrix);
    console.log(longestPath);
});

function findLongestIncreasingPath(matrix) {
    if (matrix.length === 0 || matrix[0].length === 0) return 0;
    
    const n = matrix.length;
    const m = matrix[0].length;
    const dp = new Array(n);
    for (let i = 0; i < n; i++) {
        dp[i] = new Array(m).fill(0);
    }
    
    let maxLength = 0;
    
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {
            maxLength = Math.max(maxLength, dfs(matrix, i, j, dp));
        }
    }
    
    return maxLength;
}

function dfs(matrix, i, j, dp) {
    if (dp[i][j] !== 0) return dp[i][j];
    
    const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    let max = 1;
    
    for (const [dx, dy] of directions) {
        const x = i + dx;
        const y = j + dy;
        
        if (x >= 0 && x < matrix.length && y >= 0 && y < matrix[0].length && matrix[x][y] > matrix[i][j]) {
            max = Math.max(max, 1 + dfs(matrix, x, y, dp));
        }
    }
    
    dp[i][j] = max;
    return max;
}

//Объяснение
//Чтение входных данных: Считываем размеры матрицы n и m, а затем саму матрицу.
//Инициализация матрицы DP: Создаем матрицу dp такого же размера, как исходная матрица, и заполняем ее нулями. В dp[i][j] будет храниться длина самого длинного возрастающего пути, начинающегося в клетке (i, j).
//Поиск максимального пути: Для каждой клетки матрицы вызываем функцию dfs, которая рекурсивно вычисляет длину самого длинного возрастающего пути, начинающегося в этой клетке. Результаты сохраняются в dp для избежания повторных вычислений.
//Функция dfs: Проверяет все четыре возможных направления движения. Если соседняя клетка имеет значение больше текущего, рекурсивно вычисляет длину пути для этой клетки и обновляет максимальную длину пути для текущей клетки.
//Вывод результата: Находим максимальное значение в матрице dp и выводим его.
//Этот подход гарантирует, что каждая клетка обрабатывается только один раз, что делает алгоритм эффективным с временной сложностью O(n * m).