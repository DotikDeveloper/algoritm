const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let n;
let a = [];
let currentLine = 0;

rl.on('line', (line) => {
  if (currentLine === 0) {
    n = parseInt(line.trim());
    currentLine++;
  } else {
    a = line.trim().split(' ').map(Number);
    solve();
    rl.close();
  }
});

function solve() {
  if (n === 1) {
    console.log(0);
    return;
  }

  // Реализация минимальной кучи (приоритетной очереди)
  class MinHeap {
    constructor() {
      this.heap = [];
    }

    size() {
      return this.heap.length;
    }

    enqueue(value) {
      this.heap.push(value);
      this.bubbleUp(this.heap.length - 1);
    }

    dequeue() {
      const min = this.heap[0];
      const end = this.heap.pop();
      if (this.heap.length > 0) {
        this.heap[0] = end;
        this.sinkDown(0);
      }
      return min;
    }

    bubbleUp(index) {
      const element = this.heap[index];
      while (index > 0) {
        const parentIndex = Math.floor((index - 1) / 2);
        const parent = this.heap[parentIndex];
        if (element >= parent) break;
        this.heap[index] = parent;
        this.heap[parentIndex] = element;
        index = parentIndex;
      }
    }

    sinkDown(index) {
      const left = 2 * index + 1;
      const right = 2 * index + 2;
      let smallest = index;
      const length = this.heap.length;

      if (left < length && this.heap[left] < this.heap[smallest]) {
        smallest = left;
      }
      if (right < length && this.heap[right] < this.heap[smallest]) {
        smallest = right;
      }
      if (smallest !== index) {
        [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
        this.sinkDown(smallest);
      }
    }
  }

  const minHeap = new MinHeap();

  // Добавляем все кучки в кучу
  for (const weight of a) {
    minHeap.enqueue(weight);
  }

  let totalEnergy = 0;

  // Пока в куче больше одного элемента
  while (minHeap.size() > 1) {
    // Извлекаем две самые маленькие кучки
    const first = minHeap.dequeue();
    const second = minHeap.dequeue();
    
    // Считаем энергию для их объединения
    const energy = first + second;
    totalEnergy += energy;
    
    // Добавляем новую кучку обратно в кучу
    minHeap.enqueue(energy);
  }

  console.log(totalEnergy);
}

//Ключевые особенности решения:
//Собственная реализация MinHeap:
//Поскольку Node.js 14 не имеет встроенной структуры данных "Минимальная куча", мы реализуем ее самостоятельно
//Класс MinHeap содержит все необходимые методы: enqueue, dequeue, bubbleUp и sinkDown
//Жадный алгоритм:
//Всегда объединяем две самые маленькие кучки, что гарантирует минимальные общие затраты энергии
//Этот подход аналогичен алгоритму Хаффмана для оптимального кодирования
//Эффективность:
//Временная сложность: O(n log n) - каждое из n-1 объединений требует O(log n) операций с кучей
//Пространственная сложность: O(n) для хранения кучи
//Обработка краевых случаев:
//Если кучек всего одна (n === 1), сразу возвращаем 0, так как объединять нечего
//Как это работает:
//Все кучки добавляются в минимальную кучу
//Пока в куче больше одного элемента:
//Извлекаем две самые маленькие кучки
//Суммируем их веса (это затраченная энергия)
//Добавляем сумму к общей энергии
//Помещаем новую объединенную кучку обратно в кучу
//В конце выводим общую затраченную энергию
//Это решение оптимально и работает эффективно даже для максимальных ограничений задачи (n ≤ 10⁵).