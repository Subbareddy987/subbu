var chances=sessionStorage.getItem("chances")?parseInt(sessionStorage.getItem("chances")):5;
var userscore=sessionStorage.getItem("userscore")?parseInt(sessionStorage.getItem("userscore")):0;
var computerscore=sessionStorage.getItem("computerscore")?parseInt(sessionStorage.getItem("computerscore")):0;
var user=sessionStorage.getItem("username")
if(!user){
    var user=prompt("Enter your name:")
    if (user === null || user.trim() === ""){
        alert("Please enter your name");
    }
    sessionStorage.setItem("username",user);
}
else{
    alert("Welcome "+user+" to Subbus gaming world 🎮")
}
var usert=document.querySelectorAll(".hero")[0];
usert.innerText=user
var text=document.querySelectorAll(".result")[0];
var randomplayer3=document.querySelector(".r img")
if(chances>0){
    var randomplayer1=Math.floor(Math.random()*6)+1;
    var randomdice="dice"+randomplayer1+".png";
    var randomdiceimage1="images/"+randomdice;
    var image1=document.querySelectorAll("img")[0];
    image1.setAttribute("src",randomdiceimage1)
    var randomplayer2=Math.floor(Math.random()*6)+1;
    var randomdice2="dice"+randomplayer2+".png";
    var randomdiceimage2="images/"+randomdice2;
    var image2=document.querySelector(".p2 img");
    image2.setAttribute("src",randomdiceimage2)
    if(randomplayer1>randomplayer2){
        text.innerText="🚩"+user+" wins!"
        randomplayer3.setAttribute("src","memes/pushpa.gif")
        userscore++;
    }
    else if(randomplayer1<randomplayer2){
        text.innerText="🚩Computer wins!"
        randomplayer3.setAttribute("src","memes/meme7.gif")
        computerscore++;
    }
    else{
        text.innerText="Draw!"
        randomplayer3.setAttribute("src","memes/draw.webp")
    }
    chances--;
    sessionStorage.setItem("chances",chances);
    sessionStorage.setItem("userscore",userscore);
    sessionStorage.setItem("computerscore",computerscore);
}
else{
    if(userscore>computerscore){
        text.innerText=user+" win by "+userscore+" matches"
        randomplayer3.setAttribute("src","memes/meme3.jpg")
    }
    else if(userscore<computerscore){
        text.innerText="Computer win by "+computerscore+" matches"
        randomplayer3.setAttribute("src","memes/wednesday.gif")
    }
    else{
        text.innerText="Draw!"
    }
    sessionStorage.clear();
}    

