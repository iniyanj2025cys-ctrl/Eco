    let points=0;
    let uploaded=false;
   function validate(){
  
    let name=document.getElementById("text").value;
    let photo=document.getElementById("file").files[0];
    let action=document.getElementById("action").value;
    if(name===" "||!photo)
    {alert("Please enter your name and choose photo:");
        return;

    }
    if(uploaded){
        alert("Already uploaded!Upload a new file to get more points:");
        return;
    }
    points+=10;
    uploaded=true;
    document.getElementById("output").innerHTML="FILE UPLOADED SUCCESSFULLY!<br>Total Points:"+points;
    document.getElementById("point").innerHTML="GET POINTS-"+points;
    document.getElementById("submit").disabled=true;
    
    document.getElementById("name").value=" ";
    document.getElementById("photo").value=" ";
    document.getElementById("action").value=" ";

    



}