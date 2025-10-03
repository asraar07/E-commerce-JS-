
function flattenarray(arr){
let result=[]
for(let i of arr){
    if(Array.isArray(i)){
        result=result.concat(flattenarray(i))
    }else{
        result.push(i)
    }

}
return result  
}
console.log(flattenarray([1,2,[3,4,[5,6]],7,8,[9]]))

