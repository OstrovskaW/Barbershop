var link=document.querySelector(".login");
var popup=document.querySelector(".modal-content");
var close = document.querySelector(".modal-content-close"); /*переменная закрытия крестик*/
var login = popup.querySelector("[name=login]"); /*внутри попапа(переменной popup), а не уже целого документа ищем поле ввода логина*/
var form = popup.querySelector("form");
var password = popup.querySelector("[name=password]");
var storage = localStorage.getItem("login");

link.addEventListener("click", function(event){
  event.preventDefault(); /*отменяю событие перехода по ссылке, нужно всегда им себя подстраховывать, вдруг ссылку кто-то вставит и весь код js работать перестанет, если не написать*/
  popup.classList.add("modal-content-show"); /*добавляю класс при клике в index.html, которому создала в css свойства заранее, чтобы при клике открылось окно попап с входом и логином*/
  login.focus();
});

close.addEventListener("click", function(event) {/*addEventListener реагирует на все клики по крестику, что закрывает попап*/
event.preventDefault();
popup.classList.remove("modal-content-show"); /*удаляет название класа show сдово чем закрывает попап*/
popup.classList.remove("modal-error");
});
form.addEventListener("submit", function (event) {
event.preventDefault();
console.log("Отправляем форму");
});
form.addEventListener("submit", function(event) {
if(!login.value || !password.value){
event.preventDefault();
popup.classList.add("modal-error");
} else{
localStorage.setItem("login", login.value);
}
});

link.addEventListener("click", function (event) {
event.preventDefault();
popup.classList.add("modal-content-show");
if (storage){
login.value = storage;
password.focus();
} else {
login.focus();
}
});
window.addEventListener("keydown", function(event){
if (event.keyCode === 27) { /* код клавиши экс для выхода с диалогового окна код*/
 if (popup.classList.contains("modal-content-show")){ /*contains показывает есть ли этот класс вообще у попапа*/
   popup.classList.remove("modal-content-show");
 }
}
});
