
var allsections=document.querySelectorAll("section")

var alllinks=document.querySelectorAll("nav a")









window.addEventListener("scroll",function(){
    var targetsection;

    for (let i = 0; i<allsections.length; i++) {

        if (this.scrollY>=allsections[i].offsetTop) {
           targetsection= allsections[i].getAttribute("id")
        }
        
        
    }



    for (let index = 0; index < alllinks.length; index++) {
        const element = array[index];
        
    }
})