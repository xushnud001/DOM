// const title_with_ID = document.getElementById("myTitle")

// const titles = document.querySelector(".title")
// console.log(titles);




const picture = document.createElement("img")
picture.setAttribute("src", "./nature.png")
picture.setAttribute("alt", "Nature Image")
picture.setAttribute("width", "300")
picture.setAttribute("height", "200")

picture.removeAttribute("alt")

const imgContent = document.querySelector(".img_content")
imgContent.appendChild(picture)

const link = document.createElement("a")
link.setAttribute("href", "https://www.google.com")
link.textContent = "Visit Google"
imgContent.appendChild(link)

// createElement - html tag larini yasaydi
// setAttribute - html tag lariga attribute qoshadi
// removeAttribute - html tag laridagi attributelarni ochiradi
// textContent - html tag larining ichidagi textni o'zgartiradi
// appendchild - html tag larining ichiga bosshqa bir html tagini joylashtiradi


// let num = 1
// const list = document.querySelector("ol")
// while(num < 1000) {
//     const list_item = document.createElement("li")
//     list_item.textContent = "hiii"
//     list.appendChild(list_item)
//     num++

// }