$(document).ready(function(){
    const date = new Date();    
    const hour = date.getHours();
    let message = '';
    if (hour <12){
        message = 'Good Morning';
    }else if (hour <18){
        message = 'Good Afternoon';
    }else{
        message = 'Good Evening';
    }
    $('#headingtext').empty().append(message +" From Lihor Shop");
});
