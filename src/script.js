let swichTheme = document.getElementById("swich-theme");

let darkTrack = document.querySelector(".theme-toggle-track");

let darkIndicator = document.querySelector(".theme-toggle-indicator");

let sidebar = document.querySelector(".sidebar");

let sidebarToggleBtn = document.querySelector(".sidebar-toggle");

swichTheme.addEventListener("click",() => {
   let dark = document.documentElement.classList.toggle("dark").valueOf;
   if(dark = true){
    darkTrack.classList.toggle("bg-violet-800");
    darkIndicator.classList.toggle("translate-x-6");
    darkIndicator.classList.toggle("bg-gray-300");

    let themeLable = document.querySelector(".theme-lable");
    let darkSpan = document.querySelector(".theme-icon");

    let lightSpan = document.createElement("span");
    lightSpan.classList.add("material-symbols-rounded");
    lightSpan.textContent = "light_mode";

    themeLable.replaceChild(lightSpan , darkSpan);
   };
});

sidebarToggleBtn.addEventListener("click",() => {
    sidebar.classList.toggle("collapsed");
});