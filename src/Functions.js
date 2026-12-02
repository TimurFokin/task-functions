/*
Напишите коллбек для array.filter, который отбирает все числа больше num
 */
export function higherThan(num) {
    // Возвращаем функцию-коллбек, которую filter применит к каждому элементу
    return function(element) {
        return element > num;
    };
}

/*
Напишите коллбек для array.filter, который отбирает из массива все строки, включающие в себя substr. Регистр важен.
 */
export function hasSubstring(substr) {
    return function(element) {
        // Метод includes проверяет наличие подстроки (регистр учитывается по умолчанию)
        return element.includes(substr);
    };
}

/*
Напишите функцию `multiply(num)`, которая работает вот так:
console.log(multiply(5)(10)); // 50
 */
export function multiply(num) {
    // Возвращаем анонимную функцию, которая перемножает переданное число с num
    return function(secondNum) {
        return num * secondNum;
    };
}