var mapOpen = document.querySelector(".js-open-map");
var mapPopup = document.querySelector(".modal-content-map");
var mapClose = mapPopup.querySelector(".modal-content-close"); /*переменная закрытия крестик*/

mapOpen.addEventListener("click", function(event){
  event.preventDefault(); /*отменяю событие перехода по ссылке, нужно всегда им себя подстраховывать, вдруг ссылку кто-то вставит и весь код js работать перестанет, если не написать*/
  mapPopup.classList.add("modal-content-map-show"); /*добавляю класс при клике в index.html, которому создала в css свойства заранее, чтобы при клике открылось окно попап с входом и логином*/
});

mapClose.addEventListener("click", function(event){/*addEventListener реагирует на все клики по крестику, что закрывает попап*/
event.preventDefault();
mapPopup.classList.remove("modal-content-map-show"); /*удаляет название класа show сдово чем закрывает попап*/
});

window.addEventListener("keydown", function(event){
if (event.keyCode === 27) { /* код клавиши экс для выхода с диалогового окна код*/
 if (mapPopup.classList.contains("modal-content-map-show")){ /*contains показывает есть ли этот класс вообще у попапа*/
   mapPopup.classList.remove("modal-content-map-show");
 }
}
});
