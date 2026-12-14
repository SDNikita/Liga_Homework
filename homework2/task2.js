const str = 'one.two.three.four.five';

function StrToObject(str){
    const keys = str.split('.').reverse();
    let result ={};

    for (let index in keys){
        result = { [keys[index]]: result };
    }
    return result;
}
console.log("Второе задание")
console.log(StrToObject(str));