//localStorage.setItem("name", "Tadas")

//localStorage.removeItem("name")



//console.log(localStorage.getItem("name"))

//localStorage.clear()
/*
const books = [
    {
        id: 1,
        title: "Haris poteris",
        price: 12.50,
        read: true
    },
    {
        id: 2,
        title: "LR konstitucija",
        price: 30,
        read: false
    }
]
//localStorage.setItem("books", JSON.stringify(books))
//duomenu ivedimas i storage //console.log(JSON.stringify(books))

//console.log(localStorage.getItem("books"))

// issivedimas duomenu is saugyklos //const bookStorage = JSON.parse(localStorage.getItem("books"))

//console.log(JSON.parse(localStorage.getItem("books")))


//for(let book of bookStorage){
//    console.log(book)
//}

const profile = {
  name: "Jonas",
  age: 16,
  city: "Alytus"
};

localStorage.setItem("profile", JSON.stringify(profile))

const profileStorage = JSON.parse(localStorage.getItem("profile"))

console.log(profileStorage)


const students = [
  { name: "Austėja", grade: 9 },
  { name: "Matas", grade: 8 }
];

localStorage.setItem("students", JSON.stringify(students))

const studentai = JSON.parse(localStorage.getItem("students"))

for(let studentas of studentai){
    console.log(studentas)
}


const morestudents =
    { name: "Rokas", grade: 10 }

studentai.push(morestudents)
console.log(studentai)



const movies = [
    {
        id: 1,
        title: "Haris poteris",
        price: 12.50,
        watched: true
    },
    {
        id: 2,
        title: "LR konstitucija",
        price: 45,
        watched: false
    },
    {
        id: 3,
        title: "Kung Fu panda 2",
        price: 15,
        watched: true
    }
]

localStorage.setItem("movies", JSON.stringify(movies))

const moviesStorage = JSON.parse(localStorage.getItem("movies"))

for(let movie of moviesStorage){
    console.log(movie)
}

const moreMovies =
    {
        id: 4,
        title: "Legally coco",
        price: 18.50,
        watched: false
    }

moviesStorage.push(moreMovies)
console.log(moviesStorage)
*/

console.log(window)

console.log(document)

//const vipArticle = document.getElementById("vip")

//console.log(vipArticle)
// vienas
/*
const Article = document.querySelector("article")

console.log(Article)
//visi
const articles = document.querySelectorAll("article")

console.log(articles)

for(const article of articles){
    console.log(article)
}

const pastraipos = document.querySelectorAll("article p")

for(const pastraipa of pastraipos){
    console.log(pastraipa)
}
    */


//const ArticlePastraipa = document.querySelector("article p")
//ArticlePastraipa.textContent = "Naujas tekstas"
//console.log(ArticlePastraipa.textContent)
/*
const students = ["tadas", "Monika", "Kristina"]

const ArticlePastraipa = document.querySelectorAll("article p")
for (let i = 0; i < students.length; i++) {
    ArticlePastraipa[i].textContent = students[i];
    console.log(ArticlePastraipa[i].textContent);
}
*/

const links = document.querySelectorAll("a")
for(const link of links ){
    console.log(link.href = "https://kitm.lt/")
}

const randomId = () => Math.floor(Math.random() * 100);
const Nuotrauka = `https://picsum.photos/id/${randomId}/300/400`;
const images = document.querySelectorAll("img")
for(const image of images ){
    image.src = `https://picsum.photos/id/${randomId()}/300/400`
}


//const articles = document.querySelectorAll("article")
//for(const article of articles){
//    article.classList.add("vip")
//}

//for(const article of articles){
//    article.classList = "vip text block"
//}
/*
const articles = document.querySelectorAll("article")
for (let i = 0; i < articles.length; i++) {
    for (let j = 0; j < articles.length; j++) {
        if (articles[i].querySelector("article h2").textContent.length >
            articles[j].querySelector("article h2").textContent.length) {
            articles[i].classList = "vip text block";
        }else{
            articles[i].classList = "text block"
        }
    }
}
*/

const articles = [...document.querySelectorAll("article")];
articles.sort((a, b) => 
    b.querySelector("article h2").textContent.length - a.querySelector("article h2").textContent.length
);
articles.forEach((article, i) => {
    article.classList = i === 0 ? "vip text block" : "text block";
});


const color = () => Math.floor(Math.random() * 300);
document.querySelectorAll("article").forEach(article => {
    article.style.backgroundColor = `rgb(${color()}, ${color()}, ${color()})`;
});

// sukurti li priskirti li teksta, ideti li i ul.


const li = document.createElement("li");
li.textContent = "Darbas"
li.style.color = "red"
document.querySelector("ul").appendChild(li)

const tasks = ["Mokytis JS", "Mokytis CSS", "Mokytis JAVA"]
tasks.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task;
    document.querySelector("ul").appendChild(li)
});


