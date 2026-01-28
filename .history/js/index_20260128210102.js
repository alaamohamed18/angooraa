
var allsections = document.querySelectorAll("section")

var alllinks = document.querySelectorAll("nav a")

window.addEventListener("scroll", function () {
    scrollspy()
})

function scrollspy() {
    var targetsection;

    for (let i = 0; i < allsections.length; i++) {

        if (this.scrollY >= allsections[i].offsetTop) {
            targetsection = allsections[i].getAttribute("id")
        }


    }

    for (let i = 0; i < alllinks.length; i++) {
        if (alllinks[i].getAttribute("href") == `#${targetsection}`) {
            alllinks[i].classList.add("active")
        }
        else {
            alllinks[i].classList.remove("active")
        }

    }
}










if (localStorage.getItem("mode")) {

    if (localStorage.getItem("mode") == "dark") {
        document.querySelector("html").classList.add("dark")
    }

    else {
        document.querySelector("html").classList.remove("dark")
    }
}
else {
    localStorage.setItem("mode", "dark")
}

document.getElementById("theme-toggle-button").addEventListener("click", function () {
    document.querySelector("html").classList.toggle("dark")
    if (localStorage.getItem("mode") == "dark") {
        localStorage.setItem("mode", "light")
    }
    else {
        localStorage.setItem("mode", "dark")
    }
})












document.getElementById("settings-toggle").addEventListener("click", function () {
    document.getElementById("settings-sidebar").classList.toggle("translate-x-full")
    document.getElementById("settings-toggle").classList.toggle("show")
})





var allfontsbtn = document.querySelectorAll(".myFonts button")



for (let i = 0; i < allfontsbtn.length; i++) {

    allfontsbtn[i].addEventListener("click", function () {

        for (let x = 0; x < allfontsbtn.length; x++) {
            allfontsbtn[x].classList.remove("active")

        }

        allfontsbtn[i].classList.add("active")
        localStorage.setItem("font", allfontsbtn[i].getAttribute("data-font"))

        if (allfontsbtn[i].getAttribute("data-font") == "alexandria") {
            document.body.classList.add("font-alexandria")
            document.body.classList.remove("font-tajawal")
            document.body.classList.remove("font-cairo")

        }
        else if (allfontsbtn[i].getAttribute("data-font") == "tajawal") {
            document.body.classList.add("font-tajawal")
            document.body.classList.remove("font-alexandria")
            document.body.classList.remove("font-cairo")

        }
        else if (allfontsbtn[i].getAttribute("data-font") == "cairo") {
            document.body.classList.add("font-cairo")
            document.body.classList.remove("font-alexandria")
            document.body.classList.remove("font-tajawal")


        }


    })

}














// var allfiltersbtn = document.querySelectorAll("#portfolio-filters button")

// for (let i = 0; i < allfiltersbtn.length; i++) {

//     allfiltersbtn[i].addEventListener("click", function () {


//         var allcards = document.querySelectorAll(".portfolio-item")

//         for (let i = 0; i < allcards.length; i++) {
//             allcards[i].style.transition = "opacity 0.3s ease 0s,transform 0.3s ease 0s;"
//             allcards[i].style.transform = "scale(0.6)"
//             allcards[i].style.opacity = "0"


//             setTimeout(function () {
//                 allcards[i].style.display = "none"

//             }, 400)

//             setTimeout(function () {
//                 allcards[i].style.display = "block"

//                 setTimeout(function(){
//                     allcards[i].style.transition = "opacity 0.3s ease 0s,transform 0.3s ease 0s;"
//                     allcards[i].style.transform = "scale(0.6)"
//                     allcards[i].style.opacity = "0"


//                 },100)

//             }, 400)

//         }

//         for (let x = 0; x < allfiltersbtn.length; x++) {
//             allfiltersbtn[x].classList.remove("active", "bg-linear-to-r", "from-primary", "to-secondary")
//         }

//         allfiltersbtn[i].classList.add("active", "bg-linear-to-r", "from-primary", "to-secondary")


//     })




// }







// var allfiltersbtn = document.querySelectorAll("#portfolio-filters button");

// for (let i = 0; i < allfiltersbtn.length; i++) {

//     allfiltersbtn[i].addEventListener("click", function () {

//         var allcards = document.querySelectorAll(".portfolio-item");

//         var category = allfiltersbtn[i].getAttribute("data-filter")

//         for (let j = 0; j < allcards.length; j++) {

//             allcards[j].style.transition = "opacity 0.3s ease, transform 0.3s ease";
//             allcards[j].style.transform = "scale(0.6)";
//             allcards[j].style.opacity = "0";

//             setTimeout(function () {
//                 allcards[j].style.display = "none";
//             }, 400);

//             setTimeout(function () {

//                 if (allcards[j].getAttribute("data-category" == category)) {
                    

//                     allcards[j].style.display = "block";

//                     setTimeout(function () {
//                         allcards[j].style.transform = "scale(1)";
//                         allcards[j].style.opacity = "1";
//                     }, 100);
//                 }


//             }, 400);
//         }

//         for (let x = 0; x < allfiltersbtn.length; x++) {
//             allfiltersbtn[x].classList.remove("active", "bg-linear-to-r", "from-primary", "to-secondary");
//         }

//         allfiltersbtn[i].classList.add("active", "bg-linear-to-r", "from-primary", "to-secondary");

//     });
// }




var allfiltersbtn = document.querySelectorAll("#portfolio-filters button");

for (let i = 0; i < allfiltersbtn.length; i++) {

    allfiltersbtn[i].addEventListener("click", function () {

        var allcards = document.querySelectorAll(".portfolio-item");
        var category = this.getAttribute("data-filter");

        for (let j = 0; j < allcards.length; j++) {

            allcards[j].style.transition = "opacity 0.3s ease, transform 0.3s ease";
            allcards[j].style.transform = "scale(0.6)";
            allcards[j].style.opacity = "0";

            setTimeout(function () {
                allcards[j].style.display = "none";
            }, 300);

            setTimeout(function () {

                if (
                    category === "all" ||
                    allcards[j].getAttribute("data-category") === category
                ) {

                    allcards[j].style.display = "block";

                    setTimeout(function () {
                        allcards[j].style.transform = "scale(1)";
                        allcards[j].style.opacity = "1";
                    }, 50);
                }

            }, 350);
        }

        for (let x = 0; x < allfiltersbtn.length; x++) {
            allfiltersbtn[x].classList.remove("active", "bg-linear-to-r", "from-primary", "to-secondary");
        }

        this.classList.add("active", "bg-linear-to-r", "from-primary", "to-secondary");

    });
}
