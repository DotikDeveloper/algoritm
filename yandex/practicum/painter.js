//Допустим, мы проводим онлайн-конкурс работ молодых художников. Всего представлено 
//N работ, которые идентифицируются числами от 0 до N − 1 включительно. Нужно поддержать 3 типа запроса:
//1. Лайк работы с идентификатором id.
//2. Дизлайк работы с идентификатором id.
//3. Вернуть лучшие K работ. 
// Оценку работы будем считать просто: число лайков минус число дизлайков.
//Для самого простого решения достаточно динамического массива и сортировки.

class ArtCompetition {
    constructor(n) {
        this.works = new Array(n).fill(0).map(() => ({ likes: 0, dislikes: 0 }));
    }

    like(id) {
        if (id >= 0 && id < this.works.length) {
            this.works[id].likes++;
        }
    }

    dislike(id) {
        if (id >= 0 && id < this.works.length) {
            this.works[id].dislikes++;
        }
    }

    getTopWorks(k) {
        const scores = this.works.map((work, id) => ({
            id,
            score: work.likes - work.dislikes
        }));

        scores.sort((a, b) => b.score - a.score);

        return scores.slice(0, k).map(item => item.id);
    }
}

// Пример использования:
const competition = new ArtCompetition(5);

// Добавляем оценки
competition.like(0);
competition.like(0);
competition.dislike(1);
competition.like(2);
competition.like(2);
competition.like(2);

// Получаем топ-3 работы
console.log(competition.getTopWorks(3)); // Выведет: [2, 0, 3]

//Это решение:

//Использует массив объектов для хранения данных о каждой работе
//Имеет простую и понятную структуру
//Эффективно обрабатывает запросы лайков и дизлайков
//Корректно возвращает топ работ с учетом разницы лайков и дизлайков
//Включает проверку корректности ID работ
//Временная сложность:

//like/dislike: O(1)
//getTopWorks: O(n log n) из-за сортировки
//Пространственная сложность: O(n) для хранения данных о работах

//Дополнительные возможности для улучшения:

//Добавление валидации входных данных
//Реализация кэширования результатов для частых запросов
//Добавление асинхронной обработки для больших объемов данных
//Внедрение потоковой обработки при необходимости

// Второй ваниант решения

// Класс для управления конкурсом с подсчетом баллов участников
class Competition {
    /**
     * Конструктор класса
     * @param {number} participantCount - количество участников конкурса
     */
    constructor(participantCount) {
        // Массив для хранения баллов участников
        this._scores = new Array(participantCount).fill(0);
        
        // Массив для хранения отсортированных результатов
        // В JavaScript нет встроенной структуры SortedSet, поэтому используем обычный массив
        this._orderedWorks = [];
        
        // Инициализация начального состояния
        for (let id = 0; id < participantCount; id++) {
            this._orderedWorks.push({score: 0, id});
        }
        
        // Сортировка по умолчанию
        this._orderedWorks.sort((a, b) => a.score - b.score);
    }

    /**
     * Изменяет количество баллов участника
     * @param {number} participantId - ID участника
     * @param {number} change - величина изменения баллов
     */
    _changeScore(participantId, change) {
        // Поиск текущей статистики участника
        const oldParticipantStat = this._orderedWorks.find(item => item.id === participantId);
        
        // Удаление старой статистики
        this._orderedWorks.splice(this._orderedWorks.indexOf(oldParticipantStat), 1);
        
        // Обновление баллов участника
        this._scores[participantId] += change;
        
        // Создание новой статистики
        const newParticipantStat = {
            score: this._scores[participantId],
            id: participantId
        };
        
        // Добавление новой статистики
        this._orderedWorks.push(newParticipantStat);
        
        // Пересортировка массива
        this._orderedWorks.sort((a, b) => a.score - b.score);
    }

    /**
     * Увеличивает баллы участника (лайк)
     * @param {number} participantId - ID участника
     */
    like(participantId) {
        this._changeScore(participantId, 1);
    }

    /**
     * Уменьшает баллы участника (дизлайк)
     * @param {number} participantId - ID участника
     */
    dislike(participantId) {
        this._changeScore(participantId, -1);
    }

    /**
     * Возвращает ID участников с лучшими результатами
     * @param {number} count - количество лучших результатов
     * @returns {Array} - массив ID участников
     */
    getBestWorks(count) {
        // Получение последних count элементов (лучшие результаты)
        // Реверс массива для правильного порядка
        return this._orderedWorks
            .slice(-count)
            .reverse()
            .map(item => item.id);
    }
}

// Пример использования:
//const competition = new Competition(5); // Создаем конкурс на 5 участников
//competition.like(2); // Участник 2 получил лайк
//competition.dislike(1); // Участник 1 получил дизлайк
//const top3 = competition.getBestWorks(3); // Получаем топ-3 участников
//console.log(top3); // Выведет ID лучших участников
