let shareBtn = document.querySelector("#shareBtn");
let closeBtn = document.querySelector("#closebtn");
let menu = document.querySelector("#shareMenu")

shareBtn.addEventListener("click",function(){
 
menu.classList.toggle('show-menu');

});
closeBtn.addEventListener("click",function(){
    menu.classList.toggle('show-menu');
})