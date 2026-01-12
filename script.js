var point = document.querySelector(".cursor")

var div = document.querySelector(".main")

div.addEventListener("mousemove", function(details){

    point.style.left = details.x + "px";

    point.style.top = details.y + "px";
    

})

