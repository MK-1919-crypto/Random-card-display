let x = document.getElementById("content");
let l1 = "https://i.pinimg.com/1200x/4a/50/59/4a5059a862d2f335690396dcde14fdb0.jpg";
let l2 = "https://i.pinimg.com/1200x/22/4a/4e/224a4e305f7e36d09174b649986eb4b8.jpg";
let l3 = "https://i.pinimg.com/1200x/6c/58/d9/6c58d96b0cb921e8d5c908a014cd5f8a.jpg";
let l4 = "https://i.pinimg.com/1200x/66/40/be/6640be7a08e9ba61f227f41f2520d854.jpg";
let l5 = "https://i.pinimg.com/1200x/2e/d8/fe/2ed8fea213cb2feca6d1809dea0badba.jpg";
let l6 = "https://i.pinimg.com/1200x/ab/fe/8f/abfe8fa7a0bab2ece7c70ed624547b04.jpg";
let l7 = "https://i.pinimg.com/736x/a5/d6/c4/a5d6c41dd97d96c59ec98385cc26380f.jpg";
let l8 = "https://i.pinimg.com/1200x/a8/f7/e6/a8f7e6dd522ee115b39fd6d119a63a24.jpg";
let l9 = "https://i.pinimg.com/1200x/e4/f6/22/e4f6221cb4154d468ba13872aac1518a.jpg";
let l10 = "https://i.pinimg.com/1200x/48/bb/8d/48bb8dad48135793a341982c3d62950a.jpg";
let arr = [l1, l2, l3, l4, l5, l6, l7, l8, l9, l10];
let s = " ";
for(let i = 1; i<=50; i++){
    let r = Math.floor(Math.random()*arr.length);
    s += `<div class="card"><img src="${arr[r]}"></div> `;
}
x.innerHTML = s;