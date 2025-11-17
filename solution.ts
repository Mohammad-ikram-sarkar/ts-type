

const formatValue = (value : string | number | boolean) =>{
    if(typeof value === "string" ) {
        const result = value.toUpperCase()
        return result
    }
    else if (typeof value === "number" ) {
        const result = value *10
        return result
    }
    else if (typeof value === "boolean") {
        const result = !value
        return result
    }
}


const getLength = (value : string | any[] ) => {

    if(typeof value === "string") {
        const result = value.length
        return result
    }
    return value.length


}

class Person {
    name : string;
    age : number;

    constructor(name : string , age: number) {
        this.name = name ;
        this.age = age;
    }

    getDetails() {
        const result = `Name : ${this.name} , Age : ${this.age}`
        return result
    }
}


type Item = {
    title : string;
    rating : number;

}

const filterByRating =  (items : Item[]) => {

    const result = items.filter(item => item.rating >= 4) 
    return result

}

const book : Item[] = [
    {title : "od" , rating : 4}
]

type User = {
    id: number;
    name : string;
    email: string;
    isActive : boolean;
}


const filterActiveUsers = (users : User[]) => {
    const result = users.filter(user => user.isActive === true);
    return result

}


interface Book {
    title : string;
    author : string;
    publishedYear : number;
    isAvailable :boolean;
}


const printBookDetails = (book : Book) => {
    const Available = book.isAvailable ? "yes" : "NO";

    const result = `Title : ${book.title} , Author : ${book.author} , Published : ${book.publishedYear} , Available ${Available}`
    return result
}


const getUniqueValues =(arr1 : (number | string)[] , arr2 :(number | string)[]) =>{
    
   const Allarray =  [...arr1 , ...arr2] 
   const unique = Array.from( new Set(Allarray.map(v => Number(v))))
 unique.sort((x, y) => x - y);

    return unique;    
}

type Product = {
    name : string;
    price : number;
    quantity : number;
    discount? : number;
}

const calculateTotalPrice = (products : Product[]) => {
    const result = products .map(product => {
      const baseTotal = product.price * product.quantity;
      const discountAmount = product.discount
        ? baseTotal * (product.discount / 100)
        : 0;
      return baseTotal - discountAmount;
    })
    .reduce((sum, current) => sum + current, 0);
    return result
    

}

