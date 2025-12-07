let Klight1 = document.querySelector(".light__one");
let Klight2 = document.querySelector(".light__two");
let Klight3 = document.querySelector(".light__three");
let Klight1ON = document.querySelector(".Seventeen__line1__BT1");
let Klight2ON = document.querySelector(".KeyBoard__line4__BTNE1");
let Klight3ON = document.querySelector(".KeyBoard__Diffrent-bTns2");
let ScreenON = document.querySelector(".switch__plug__PC");
let CpuON = document.querySelector(".switch__plug__CPU");
let ScreenOnwire = document.querySelector(".On__wirser1");
let CpuOnwire = document.querySelector(".On__wirser2");
let FirstOpen = document.querySelector(".First__time__Squre");
let Mypcscreen = document.querySelector(".Screen__LCD");
let CPUBUttonC = document.querySelector(".ON__OFF");
let lodingstep = document.querySelector(".loding__step");
let okeybtn = document.querySelector(".Sub__pass");
let PassStep = document.querySelector(".password__step");
let hint = document.querySelector(".hint");
let windowmenu = document.querySelector(".win__menu")
let windowicon = document.querySelector(".window-icon")
let dvdbtn = document.querySelector(".DVD__room_ButtonBtn");
let dvdlight = document.querySelector(".CD__ROOM__light");
let Disktop = document.querySelector(".Desktop__step");
let mouselight = document.querySelector(".MOU__SE");
let ComOns = document.querySelector(".computer__ons");
let PCicon = document.querySelector(".pc__icon");
let crosing = document.querySelector(".croseing")
let winicon2 = document.querySelector(".window-icon2")
let winmenu2 = document.querySelector(".win__menu2");
let LCDbut = document.querySelector(".LCD__btn5")
let Reverseopssition = 0

ScreenON.addEventListener("click",()=>{
    if(Reverseopssition==0){
        gsap.to(".First__time__Squre",{
            x:300,
            y:-80,
            duration:50,
            repeat:-1,
            yoyo:true,
        })
        LCDbut.addEventListener("click",()=>{
            if(Reverseopssition==0){
             setTimeout(()=>{
                lodingstep.style.visibility="hidden"
                Disktop.style.visibility="hidden"
                FirstOpen.style.visibility="visible"
                    Reverseopssition=1
             },200)
            }
            else{
                setTimeout(()=>{
                    lodingstep.style.visibility="hidden"
            Disktop.style.visibility="visible"
            FirstOpen.style.visibility="hidden"
            Reverseopssition=0
                },200)
            }
        })
        ScreenON.style.marginTop="585px"
        ScreenOnwire.style.marginTop="490px"
        LCDbut.style.color="yellow"
        LCDbut.style.boxShadow="0 0 15px rgba(255, 155, 0, 0.479)"
        setTimeout(()=>{
            setTimeout(()=>{
             FirstOpen.style.visibility="visible"
             FirstOpen.style.marginTop="-130px"
            },650)
            Mypcscreen.style.background="linear-gradient(#111111,#000000)"

        },600)
    Reverseopssition=1
    }else{
        ScreenON.style.marginTop="570px"
                ScreenOnwire.style.marginTop="480px"
                setTimeout(()=>{
                    FirstOpen.style.visibility="hidden"
                    Mypcscreen.style.background="linear-gradient(#313131,#212121)"
        
                },300)
    Reverseopssition=0
    }
})
CpuON.addEventListener("click",()=>{
    if(Reverseopssition==0){
        Klight1ON.addEventListener("click",()=>{
            if(Reverseopssition==0){
                Klight1.style.backgroundColor="yellow"
                Reverseopssition=1
            }else{
                Klight1.style.backgroundColor="#212121"
                Reverseopssition=0
            }
        })
        Klight2ON.addEventListener("click",()=>{
            if(Reverseopssition==0){
                Klight2.style.backgroundColor="yellow"
                Reverseopssition=1
            }else{
                Klight2.style.backgroundColor="#212121"
                Reverseopssition=0
            }
        })
        Klight3ON.addEventListener("click",()=>{
            if(Reverseopssition==0){
                Klight3.style.backgroundColor="yellow"
                Reverseopssition=1
            }else{
                Klight3.style.backgroundColor="#212121"
                Reverseopssition=0
            }
        })
        dvdbtn.addEventListener("click",()=>{
            let cl2 = setInterval(()=>{
                 if(Reverseopssition==0){
                     dvdlight.style.backgroundColor="yellow"
                    setTimeout(()=>{
                  if(Reverseopssition==0){
                    DVDopener.style.visibility="visible"
                    DVDopener.style.hieght="300px"
                    DVDopener.style.marginTop="10px"
                    DVDopener.style.background="linear-gradient(#313131,#212121)"
                    DVDopener.style.transition="0.9s"
                    Reverseopssition=1
                  }
                  else{
                    DVDopener.style.visibility="hidden"
                    DVDopener.style.hieght="300px"
                    DVDopener.style.marginTop="-15px"
                    DVDopener.style.background="linear-gradient(#313131,#212121)"
                    DVDopener.style.transition="0.9s"
                    Reverseopssition=0
                  }
                    },1500)
                     Reverseopssition=1
                 }
                 else{
                     dvdlight.style.backgroundColor="#212121"
                     Reverseopssition=0
                     setTimeout(() => {
                         clearInterval(cl2)
                     },2000);
                 }
             })
         })
        CpuON.style.marginTop="585px"
        CpuOnwire.style.marginTop="490px"
        CPUBUttonC.style.color="yellow"
        CPUBUttonC.style.boxShadow="0 0 100px rgba(255, 155, 0, 0.479)"
        CPUBUttonC.addEventListener("click",()=>{
            setTimeout(()=>{
                Mypcscreen.style.background="linear-gradient(#313131,#212121)"
                mouselight.style.backgroundColor="red"
                mouselight.style.boxShadow="0 0 100px rgba(150, 0, 0, 0.37)"
            FirstOpen.style.visibility="hidden"
            setTimeout(()=>{
                lodingstep.style.visibility="visible"
                let awi = 0;
                function abcd(){
                    let cl = setInterval(()=>{
                        if(awi<100){
                            awi++;
                            document.querySelector(".Lod").textContent=awi;
                        }
                        else{
                            clearInterval(cl)
                            setTimeout(()=>{
                                lodingstep.style.visibility="hidden"
                                PassStep.style.visibility="visible"
                            },300)
                        }
                    },150)
                }
                abcd();
            },150)
            },300)
        })
    Reverseopssition=1
    }else{
        CpuON.style.marginTop="570px"
        CpuOnwire.style.marginTop="480px"
        CPUBUttonC.style.color="white"
    Reverseopssition=0
    }
})

hint.addEventListener("click",()=>{
    setTimeout(()=>{
  document.querySelector(".show").style.visibility="visible" 
    },200)
})

windowicon.addEventListener("click",()=>{
if(Reverseopssition==0){
        windowmenu.style.visibility="visible"
        windowmenu.style.transition="0.05s"
        Reverseopssition=1
}
else{
    windowmenu.style.visibility="hidden"
    windowmenu.style.transition="0.05s"
    Reverseopssition=0
}
})

okeybtn.addEventListener("click",()=>{
    Disktop.style.visibility="visible"
    PassStep.style.visibility="hidden"
    document.querySelector(".show").style.visibility="hidden" 
})

PCicon.addEventListener("dblclick",()=>{
    ComOns.style.visibility="visible"
    Disktop.style.visibility="hidden"
})

crosing.addEventListener("click",()=>{ 
        ComOns.style.visibility="hidden"
    Disktop.style.visibility="visible"
})

winicon2.addEventListener("click",()=>{
    if(Reverseopssition==0){
        winmenu2.style.visibility="visibile"
        Reverseopssition=1
    }
    else{
        winmenu2.style.visibility="hidden"
        Reverseopssition=0
    }
})



let lyence = document.querySelector(".my__lience");
let Questionicon = document.querySelector(".polices");
let agree = document.querySelector(".agri");

Questionicon.addEventListener("click",()=>{
        setTimeout(()=>{
lyence.style.visibility="visible"
Disktop.style.visibility="hidden"
        },150)
})
agree.addEventListener("click",()=>{
    setTimeout(()=>{
        lyence.style.visibility="hidden"
    Disktop.style.visibility="visible"
    },150)
})

let DVDopener = document.querySelector(".opener__dvd")

gsap.to(".golo1",{
    x:390,
    y:-260,
    duration:1,
})
gsap.to(".golo2",{
    x:450,
    y:-260,
    duration:1,
    delay:1,
})
gsap.to(".golo3",{
    x:510,
    y:-260,
    duration:1,
    delay:2,
})
gsap.to(".golo4",{
    x:570,
    y:-260,
    duration:1,
    delay:3,
})
gsap.to(".golo5",{
    x:650,
    y:-260,
    duration:1,
    delay:4,
})

let gogo1 = document.querySelector(".golo1")
let gogo2 = document.querySelector(".golo2")
let gogo3 = document.querySelector(".golo3")
let gogo4 = document.querySelector(".golo4")
let gogo5 = document.querySelector(".golo5")
let gogoh1 = document.querySelector(".view__name")
let viewhide = document.querySelector(".view__time")
let dotss = document.querySelector(".dotts")
let takkar = document.querySelector(".takkar__bol")

gsap.to(".dotts",{
    color:"gray",
    repeat:-1,
    yoyo:true,
})

setTimeout(()=>{
    gogoh1.style.visibility="visible"
},8000)

setTimeout(()=>{
 gsap.to(".golo1",{
        x:390,
        y:-320,
        duration:1,
})
gsap.to(".golo2",{
    x:390,
    y:-320,
    duration:1,
})
gsap.to(".golo3",{
    x:390,
    y:-320,
    duration:1,
})
gsap.to(".golo4",{
    x:390,
    y:-320,
    duration:1,
})
gsap.to(".golo5",{
    x:390,
    y:-320,
    duration:1,
})
document.querySelector(".view__opens").style.visibility="visible"
setTimeout(()=>{
    let startzero = 50;
function abcdq(){
  let CV = setInterval(()=>{
        if(startzero<100){
            startzero++;
        document.querySelector(".view__opens").textContent=startzero
        }else{
           clearInterval(CV) 
           setTimeout(()=>{
            viewhide.style.visibility="hidden"
            gogoh1.style.visibility="hidden"
            document.querySelector(".view__opens").style.visibility="hidden"
          setTimeout(()=>{
                takkar.style.visibility="hidden"
                gsap.to(".takkar__bol",{
                    x:100,
                    y:-5,
                })
                setTimeout(()=>{
                    gsap.to(".golo2",{
                        y:-100,
                        x:250,
                    })
                },800)
            })
           },5000)
        }
    },30)
    setTimeout(()=>{
        gsap.to(".golo1",{
            x:800,
            y:-200,
            backgroundColor:"red",
            border:"2px solid red",
            duration:1,
    })
    gsap.to(".golo2",{
        x:100,
        backgroundColor:"yellow",
        border:"2px solid yellow",
        y:-300,
        duration:1,
    })
    gsap.to(".golo3",{
        x:250,
        backgroundColor:"green",
        border:"2px solid green",
        y:-100,
        duration:1,
    })
    gsap.to(".golo4",{
        x:900,
        backgroundColor:"orange",
        border:"2px solid orange",
        y:-400,
        duration:1,
    })
    gsap.to(".golo5",{
        x:600,
        backgroundColor:"white",
        y:-50,
        duration:1,
    })
    },1500)
}
abcdq();

},1000)

},5050)

