let clouds = [...document.querySelectorAll(".header__cloud")],
    boat = document.querySelector(".header__boat")

window.addEventListener("scroll", () => {
    clouds.forEach(img => {
        let speed = img.getAttribute("data-speed")
        img.style.transform = `translateX(${window.scrollY * speed}px)`
        // img.style.transition = ".2s"
        
        boat.style.transform = `translateX(${window.scrollY * speed}px)`
        //  boat.style.transition = ".1s"
    })
    console.log(window.scrollY)
})

let h1 = document.querySelector(".header__title")

let text = h1.textContent
h1.textContent = " "

function str(x = 0){
    h1.textContent += text[x]
    x++

    if(x < text.length){
        setTimeout(() => {
            str(x)
        }, 200)
    }
}
str()

let parallaxBox = document.querySelector(".parallax__box"),
    parallaxBall = [...document.querySelectorAll(".parallax__ball")]

parallaxBox.addEventListener("mousemove", (e) => {
    let x = (window.innerWidth - e.pageX) / 40
    let y = (window.innerHeight - e.pageY) / 40  

    parallaxBall.forEach(img => {
        img.style.transform = `translate(${x}px, ${y}px)`
    });
})

let timer = document.querySelector(".timer");
let nums = document.querySelectorAll(".timer__card-num");
let worked = false;

window.addEventListener("scroll", () => {
    let top = timer.getBoundingClientRect().top;
    let triggerPoint = window.innerHeight - 300; // pastroq nuqta

    if (top < triggerPoint && !worked) {
        worked = true;

        nums.forEach(num => {
            let target = +num.dataset.num;
            let current = 0;

            let interval = setInterval(() => {
                current += 5;

                if (current >= target) {
                    num.textContent = target;
                    clearInterval(interval);
                } else {
                    num.textContent = current;
                }
            }, 20);
        });
    }
});
