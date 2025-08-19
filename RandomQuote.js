const btn=document.getElementById("btn");
const output=document.getElementById("output");

const quotes =
[
     "I may disagree with what you say, but I will defend to death your right to say it",
     "Only a life lived for others is a life worthwhile.", 
     "Do not dwell in the past, do not dream of the future, concentrate the mind on the present moment.", 
     "Just one small positive thought in the morning can change your whole day.", 
     "Love all, trust a few, do wrong to none.", 
     "You only live once, but if you do it right, once is enough.", 
     "To love oneself is the beginning of a lifelong romance.", 
  
]

btn.addEventListener("click",function(){
    const randomQuote=quotes[Math.floor(Math.random()*quotes.length)]
    output.innerHTML=randomQuote;
})
