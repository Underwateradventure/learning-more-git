// https://edabit.com/challenge/Gpy2qSFnfhGJnWMMj
const canNest = (arr1, arr2) => {
    if (Math.min(arr1) > Math.min(arr2) && Math.max(arr1) < Math.max(arr2)) {
        console.log("true")
    } else {
        console.log("false")
    }
}
canNest([1, 2, 3, 4], [0, 3]);