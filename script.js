var arr=[
    {dp:"https://wallpaperaccess.com/full/1078823.jpg",story:"https://tse1.mm.bing.net/th/id/OIP.TPk_SYTA8uWcn_nm-IENTAHaHa?pid=Api&P=0&h=180 "},
    {dp:"https://pbs.twimg.com/media/Fx0X6yuaIAAas7O.jpg",story:" https://tse3.mm.bing.net/th/id/OIP.7Rk1aiuOn870JN2S2y_SvgHaLH?pid=Api&P=0&h=180"},
    {dp:"https://tse3.mm.bing.net/th/id/OIP.PtZf78ONXrRFMCFE8UPqBgHaJ3?pid=Api&P=0&h=180",story:"https://tse4.mm.bing.net/th/id/OIP.b7r1wGbOxKC_fmpnu8m5RAHaJQ?pid=Api&P=0&h=180"},
    {dp:"https://wallpapers.com/images/hd/lisa-blackpink-hd-ice-cream-music-video-7lrl96ijauoefjj1.jpg",story:"https://pbs.twimg.com/media/BwHVd4XCQAILEZq.jpg"},
]

var clutter=""
arr.forEach(function(elem,idx){
    clutter+=`<div class="story">
    <img id="${idx}"  src="${elem.dp}" alt="">
</div>`
})

document.querySelector(".stories").innerHTML=clutter;
document.querySelector(".stories").addEventListener("click",function(dets){
   document.querySelector("#full-screen").style.display="block"
    document.querySelector("#full-screen").style.backgroundImage=`url(${arr[dets.target.id].story})`
})