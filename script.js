const btn=document.getElementById("btn");

const colors=[
    "red",
    "blue",
    "green",
    "yellow",
    "orange",
    "purple",
    "pink",
    "brown",
    "skyblue"

];
btn.addEventListener("click",()=>{
    const randomIndex = Math.floor(Math.random() * colors.length);
    document.body.style.backgroundColor=colors[randomIndex];
});