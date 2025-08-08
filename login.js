function Login(){
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    if(email== 'guest123@gmail.com' && password== 'guest123'){
        window.location.assign("reserve.html");
        alert("Login Successfully");
      return;
    }
    alert("Wrong password HEHE")
    return;
}

