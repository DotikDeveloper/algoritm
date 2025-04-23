const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let n, X;
let vertices = [];
let currentLine = 0;

rl.on('line', (line) => {
  if (currentLine === 0) {
    [n, X] = line.trim().split(' ').map(Number);
    currentLine++;
  } else {
    const [p, w] = line.trim().split(' ').map(Number);
    vertices.push({ parent: p, weight: w });
    currentLine++;
    if (currentLine > n) {
      solve();
      rl.close();
    }
  }
});

function solve() {
  let count = 0;
  // Создаем массив детей для каждой вершины
  const children = new Array(n).fill().map(() => []);
  let root = -1;
  
  // Строим дерево
  for (let i = 0; i < n; i++) {
    const parent = vertices[i].parent;
    if (parent === -1) {
      root = i;
    } else {
      children[parent].push(i);
    }
  }

  // Для каждой вершины будем хранить текущую сумму пути
  const prefixSums = new Map();
  prefixSums.set(0, 1); // Базовый случай: сумма 0 встречается 1 раз

  function dfs(node, currentSum) {
    currentSum += vertices[node].weight;
    // Проверяем, есть ли (currentSum - X) в наших префиксных суммах
    count += prefixSums.get(currentSum - X) || 0;
    
    // Добавляем текущую сумму в мапу
    prefixSums.set(currentSum, (prefixSums.get(currentSum) || 0) + 1);
    
    // Рекурсивно обрабатываем детей
    for (const child of children[node]) {
      dfs(child, currentSum);
    }
    
    // Убираем текущую сумму из мапы (backtracking)
    prefixSums.set(currentSum, prefixSums.get(currentSum) - 1);
    if (prefixSums.get(currentSum) === 0) {
      prefixSums.delete(currentSum);
    }
  }

  dfs(root, 0);
  console.log(count);
}

//Объяснение решения:
//Ввод данных:
//Считываем количество вершин n и целевой вес X
//Считываем информацию о каждой вершине (родитель и вес)
//Построение дерева:
//Создаем массив children, где для каждой вершины храним список ее детей
//Находим корень дерева (вершину с parent = -1)
//Обход дерева (DFS):
//Используем глубинный поиск для обхода дерева
//В процессе обхода поддерживаем текущую сумму весов от корня до текущей вершины
//Используем технику префиксных сумм для эффективного подсчета путей
//Подсчет путей:
//Для каждой вершины проверяем, есть ли в пройденном пути подпуть с суммой X
//Это делается проверкой наличия значения (currentSum - X) в мапе префиксных сумм
//Увеличиваем счетчик, если такой подпуть существует
//Backtracking:
//После обработки поддерева удаляем текущую сумму из мапы префиксных сумм
//Это необходимо для корректной обработки параллельных ветвей дерева
//Сложность алгоритма:
//Временная сложность: O(n), так как мы посещаем каждую вершину ровно один раз
//Пространственная сложность: O(n) для хранения дерева и префиксных сумм
//Это решение эффективно работает даже для больших деревьев (до 2·10⁵ вершин) благодаря использованию оптимального алгоритма с префиксными суммами.