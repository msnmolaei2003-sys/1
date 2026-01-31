var cornometr = document.querySelector("#timer");
var textbox = document.querySelector(".textarea");
var resetbutton = document.querySelector("#my-btn");
var bordertext = document.querySelector("#part-writing");
var textpattern = document.querySelector(".two p").innerHTML;  //متن الگو
var time = [0, 0, 0, 0];
var first = false;
var interval;

function timestarter() {
  time[3]++;
  time[0] = Math.floor(time[3] / 6000); //minute
  time[1] = Math.floor(time[3] / 100 - time[0] * 60); //second
  time[2] = Math.floor(time[3] - time[1] * 100 - time[0] * 6000); //sadom second
  var maintime =
    addingzero(time[0]) + ":" + addingzero(time[1]) + ":" + addingzero(time[2]);
  cornometr.innerHTML = maintime;

  
}
function addingzero(t) {
    if (t < 10) {
      return (t = "0" + t);
    } else {
      return t;
    }
  }
function myinterval() {
  var textlength = textbox.value.length;
 
  if ((textlength == 0) && !first) {
    first = true;
    interval = setInterval(timestarter, 10);
  }
}

function reseting() {
  clearInterval(interval);
  interval = null;
  time = [0, 0, 0, 0];
  cornometr.innerHTML = "00:00:00";

  first = false;
  textbox.value ="";
  bordertext.style.backgroundColor="grey";
}

function colorchanging(){

let textinput=textbox.value;                                      //متن واردشده توسط کاربر  
let textcomparison=textpattern.substring(0,textinput.length);    //بخشی از متن
if (textinput==textpattern) {
  bordertext.style.backgroundColor="green";
  clearInterval(interval);
}


else{
  if(textinput==textcomparison){
  bordertext.style.backgroundColor="yellow";
 }
 if(textinput!=textcomparison  && textinput!=textpattern){
   bordertext.style.backgroundColor="red";
 }
 }

}

//Events...............................

textbox.addEventListener("keypress", myinterval);
resetbutton.addEventListener("click", reseting);
textbox.addEventListener("keyup", colorchanging);
