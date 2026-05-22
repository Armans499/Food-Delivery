let form = document.getElementById("register-form")

form.addEventListener("submit",function(event){

   event.preventDefault()

   // VALUES

   let username = document.getElementById("reg-user").value.trim()

   // let email = document.getElementById("reg-email").value.trim()

   let password = document.getElementById("reg-pass").value.trim()

   let confirmPassword = document.getElementById("confirm-pass").value.trim()

   // EMPTY VALIDATION

   if(username === "" || password === "" || confirmPassword === ""){

      alert("Please fill all fields")

      return
   }

   // PASSWORD MATCH

   if(password !== confirmPassword){

      alert("Passwords do not match")

      return
   }

   // SAVE DATA

   localStorage.setItem("username",username)

   // localStorage.setItem("email",email)

   localStorage.setItem("password",password)

   // SUCCESS

   alert("Registration Successful 😎")

   // REDIRECT

   window.location.href="login.html"

})