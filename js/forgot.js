let form=document.getElementById("forgot-form")
form.addEventListener("submit",function(event){
    event.preventDefault()
    // input values
    let username=document.getElementById("forgot-user").value.trim()
    let newPassword=document.getElementById("new-pass").value.trim()

    // stored data
    let storedUser=localStorage.getItem("username")

    // empty check
    if(username==="" || newPassword===""){
        alert("Please fill all fields")
        return
    }
    //username check
    if(username===storedUser){
        //update password
        localStorage.setItem("password",newPassword)
        alert("Password Updated Successfully")

        // redirect
        window.location.href="login.html"
    }else{
        alert("Username not found")
    }
})