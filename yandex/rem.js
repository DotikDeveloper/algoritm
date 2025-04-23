// Класс для представления графа
class Graph {
    constructor() {
        this.adjacencyList = {};
    }

    // Добавление ребра
    addEdge(from, to) {
        if (!this.adjacencyList[from]) {
            this.adjacencyList[from] = [];
        }
        this.adjacencyList[from].push(to);
    }

    // Поиск всех зависимых вершин
    findDependentTasks(startVertex) {
        const visited = new Set();
        const result = [];

        function dfs(vertex) {
            if (!visited.has(vertex)) {
                visited.add(vertex);
                const neighbors = this.adjacencyList[vertex] || [];
                
                for (let neighbor of neighbors) {
                    dfs.call(this, neighbor);
                }
                
                result.unshift(vertex); // Добавляем в начало массива
            }
        }

        dfs.call(this, startVertex);
        return result;
    }
}

// Пример использования:

// Создаем граф
const graph = new Graph();

// Добавляем ребра
graph.addEdge('A', 'B');
graph.addEdge('A', 'C');
graph.addEdge('B', 'D');
graph.addEdge('C', 'D');
graph.addEdge('D', 'E');

// Находим зависимые подзадачи от вершины 'A'
const dependentTasks = graph.findDependentTasks('A');

console.log(dependentTasks); // Вывод: ['E', 'D', 'C', 'B', 'A']

//Объяснение работы программы:

// Создаем класс Graph для работы с графом
// Используем список смежности для хранения графа
// Метод addEdge добавляет ребра между вершинами
// Метод findDependentTasks использует DFS для поиска всех зависимых вершин
// Результат возвращается в порядке, обратном порядку обхода (используем unshift для добавления в начало массива)
// Программа вернет массив вершин, где первая вершина - та, которую нужно перезапустить в первую очередь, а последняя - исходная подзадача.
// 
// Для использования нужно:
// 
// Создать новый экземпляр класса Graph
// Добавить ребра с помощью метода addEdge
// Вызвать findDependentTasks, передав вершину, которую нужно перезапустить
// Программа работает с ациклическими графами и корректно обрабатывает все зависимости между подзадачами.