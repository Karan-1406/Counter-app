let count=0;
let countValue=document.querySelector(".count");
let increaseBtn=document.querySelector(".increase");
let decreasebtn=document.querySelector(".decrease");
let resetBtn=document.querySelector(".reset");
increaseBtn.addEventListener("click",function(){
  count++;
  countValue.innerHTML=count;
});
decreasebtn.addEventListener("click",function(){
  count--;
  countValue.innerHTML=count;
});
resetBtn.addEventListener("click",function(){
  count=0;
  countValue.innerHTML=count;
});