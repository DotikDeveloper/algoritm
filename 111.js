/**
 * Нужно написать функцию, которая принимает число N и возвращает функцию,
 * вызов которой первые N раз возвращает 'yes', а потом – 'no'.
 */
function canGetCount(n) {
    // code here
    let i = 0;
    let setStr = () => {
        i++;
        if (i <= n) {
            return 'yes';
        }
        return 'no';
    }

    return setStr;
}

const getOne = canGetCount(2);

// getOne()  === 'yes'
// getOne()  === 'yes'
// getOne()  === 'no'




/**
 * Нужно написать функцию get. На вход функция принимает объект и путь до поля объекта.
 * Путь – это строка, разделенная точкой. Функция должна вернуть соответствующее поле объекта.
 * Запрашиваемого поля в объекте может не быть.
 */

function get(obj, path) {
    // your code here
    let st = path.split('.');
    //  st = [a, b]
    let res = obj;

    st.forEach((key, i)=> {
        res = res[key]
    })

    return res
}

const obj = {
    a: {
        b: {
            c: 'd'
        },
        e: 'f'
    }
};

get(obj, 'a.b');   // { c : 'd' }  obj[a[b]]
get(obj, 'a.b.c'); // 'd'
get(obj, 'a.e');   // 'f'
get(obj, 'a.x.e'); // undefined
