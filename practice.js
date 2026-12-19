function higherOrderFunction(fn, a, b){
    return fn(a, b)
}

function add(a, b){
    return a+b
}

function sub(a, b){
    console.log(a-b)
}

// function mul(a, b){
//     console.log(a*b)
// }

higherOrderFunction(add, 1, 2)
higherOrderFunction(sub, 9, 2)
