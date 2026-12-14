function SumSam(number){
    const add = (nextNumber)=>{
        return SumSam(number + nextNumber);
    }
    add.valueOf = () => number;
    return add;
}

console.log("Первое задание")
console.log(Number(SumSam(2)(3)(5)));
console.log(Number(SumSam(2)(3)(5)(2)(3)(5)(2)(3)(5)));
