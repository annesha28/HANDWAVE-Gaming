const time = document.querySelector('.time');
const start = document.querySelector('.start');
let count = 29;
let h=0;
let r=0;
start.addEventListener('click', function() {
        
    start.disabled = true;
    let countdown = setInterval(() => {
        time.innerText = count;
       
       count--;
        
           if (count <0) {
            clearInterval(countdown); 
            document.querySelector(".p2").innerText="You dont deserve a chocolate";
            setTimeout(function() {
                alert("Time's up!");
            }, 1000); 
           
            start.disabled = false;  
             }
             if(count>25)
             {
                document.querySelector(".p2").innerText="be carefull of the time..";
             }
            
               
    }, 1000);
});

function change(button)
{
    if(button.style.backgroundColor=="brown")
{
   
}
else
 {   
    h++;
    if(h==1)
    {
        document.querySelector(".p2").innerText="wow am suprised you got one";
    }
    if(h==2)
        {
            document.querySelector(".p2").innerText="you got lucky";

        }
        if(h==3)
            {
                document.querySelector(".p2").innerText="oh god just one more and you have "+count+" seconds to go";
            }
    if(h==4)
    {   document.querySelector(".p2").innerText="damn you deserve a choclate";
        setTimeout(function() {
            alert("you won in "+count+" seconds"); 
        }, 1000); 
       
    }
    button.style.backgroundColor='brown';
   if(count <38){
    document.querySelector(".three").innerText= '+3';
    count=count+3;
   }
   document.querySelector('.three').style.color="black";
   setTimeout(function() {
    document.querySelector('.three').style.color=" #bb9457";
}, 1000); 
 }
}

function dchange(j)
{   
    
    document.querySelector(".three").innerText= -3;
    document.querySelector('.three').style.color="black";
    setTimeout(function() {
     document.querySelector('.three').style.color=" #bb9457";
 }, 1000); 
 count=count-3;
 if(j==0)
 {   r++;
    setTimeout(function() {
    
    document.querySelector('.i').style.display="block";
   
   
}, 300);
 }
 if(j==1)
 {    r++;
    setTimeout(function() {
    
    document.querySelector('.i1').style.display="block";
   
}, 300);
}
if(j==2)
    {    r++;
        setTimeout(function() {
     
       document.querySelector('.i2').style.display="block";
      
   }, 300);
   }
   if(j==3)
    {    r++;
        setTimeout(function() {
     
       document.querySelector('.i3').style.display="block";
      
   }, 300);
   }
   if(j==4)
    {     r++;
        setTimeout(function() {
     
       document.querySelector('.i4').style.display="block";
      
   }, 300);
   }
   if(j==5)
    {    r++;
        setTimeout(function() {
     
       document.querySelector('.i5').style.display="block";
      
   }, 300);
   }
   if(j==6)
    {   r++;
         setTimeout(function() {
     
       document.querySelector('.i6').style.display="block";
      
   }, 300);
   }
   if(j==7)
    {    r++;
        setTimeout(function() {
     
       document.querySelector('.i7').style.display="block";
      
   }, 300);
   }
   if(r==1)
   {
    document.querySelector(".p2").innerText="you always have a bad choice";
   }
   if(r==3)
    {
     document.querySelector(".p2").innerText="you don't deverve to be in kjc";
    }
    if(r==2)
    {
        document.querySelector(".p2").innerText="wrong button again";
    }
    if(r==4)
    {    
        document.querySelector(".p2").innerText="you cant be more wrong in your life";
        setTimeout(function() {
           alert("you lost in "+count+"seconds");
        }, 1000); 

    }
}
