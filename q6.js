let myProfile ={
    name:"Chizom Chukwurah",
    age: 25,
    country: "Nigeria",
    hobby: "playing videoGames",
};
function displayProfile(person){
  console.log(`my name is ${person.name}, I am ${person.age} years old, lives in ${person.country}, and loves ${person.hobby}.`);
}
displayProfile(myProfile);