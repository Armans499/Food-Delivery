document.addEventListener("DOMContentLoaded",()=>{

   let cart = []
   let total=0;

   let cartCount = document.getElementById("cart-count")

   let buttons = document.querySelectorAll(".add-card")

   buttons.forEach((button)=>{

   button.addEventListener("click",()=>{

      let foodName = button.getAttribute("data-name")

      let foodPrice = button.getAttribute("data-price")

      let item = {
         name: foodName,
         price: foodPrice
      }

      cart.push(item)
      total += Number(foodPrice)

      document.getElementById("cart-total").innerText = total

      cartCount.innerText = cart.length

      console.log(cart)

      let cartItems = document.getElementById("cart-items")

      let cartBox = document.createElement("div")

      cartBox.classList.add("cart-item")

      cartBox.innerHTML = `

      <div class="d-flex justify-content-between align-items-center">

         <div>

            <h5>${foodName}</h5>

            <p class="text-warning">₹${foodPrice}</p>

         </div>

         <button class="remove-btn">

            Remove

         </button>

      </div>

      `

      cartItems.appendChild(cartBox)  
      
      let cartToast=document.getElementById("cart-toast")
      cartToast.classList.add("show")
      setTimeout(()=>{
         cartToast.classList.remove("show")
      },2000)


      // REMOVE BUTTON

      let removeBtn = cartBox.querySelector(".remove-btn")

      removeBtn.addEventListener("click",()=>{

         cartBox.remove()

         total-=Number(foodPrice)

         document.getElementById("cart-total").innerText=total

         cart.pop()

         cartCount.innerText = cart.length

      })

   })

})

   // OPEN CART

   let cartIcon = document.getElementById("cart-icon")

   let cartSidebar = document.getElementById("cart-sidebar")

   let closeCart = document.getElementById("close-cart")

   cartIcon.addEventListener("click",(e)=>{

      e.preventDefault()

      cartSidebar.classList.add("active")

   })


   // CLOSE CART

   closeCart.addEventListener("click",()=>{

      cartSidebar.classList.remove("active")

   })

   let checkoutBtn=document.getElementById("checkout-btn")

checkoutBtn.addEventListener("click",()=>{
   localStorage.setItem("cartData",JSON.stringify(cart))
   window.location.href="bill.html"
})


// scroll ke liye
let sections = document.querySelectorAll("section")
let navLinks = document.querySelectorAll(".nav-link")
window.addEventListener("scroll",()=>{
   let current = ""
   sections.forEach((section)=>{
      let sectionTop = section.offsetTop
      let sectionHeight = section.clientHeight
      if(scrollY >= sectionTop - 300){
         current = section.getAttribute("id")
      }
   })
   navLinks.forEach((link)=>{
      link.classList.remove("active")
      if(link.getAttribute("href") === `#${current}`){
         link.classList.add("active")
      }
   })
})

// email JS

emailjs.init("1Y_sT0LcbYVVgG9sp")
let form=document.querySelector("#contact-form")
let sendBtn=document.getElementById("send-btn")
form.addEventListener("submit",function(event){
   event.preventDefault()
//input values
let nameInput=document.querySelector("#name").value.trim()
let numberInput = document.querySelector("#number").value.trim()
let emailInput = document.querySelector("#email").value.trim()
let messageInput = document.querySelector("#message").value.trim()

//error
let nameError = document.querySelector("#name-error")
let numberError = document.querySelector("#number-error")
let emailError = document.querySelector("#email-error")
let messageError = document.querySelector("#message-error")

// reset error

nameError.classList.add("d-none")
numberError.classList.add("d-none")
emailError.classList.add("d-none")
messageError.classList.add("d-none")

// validation check
let isValid=true;
// name
if(nameInput===""){
   nameError.classList.remove("d-none")
   isValid=false;
}
// number
if(numberInput.length!==10){
   numberError.classList.remove("d-none")
      isValid=false;
}
// email
if(emailInput===""){
   emailError.classList.remove("d-none")
   isValid=false;
}
// message
if(messageInput===""){
   messageError.classList.remove("d-none")
}
// stop form
if(!isValid){
   let errorToast=document.getElementById("error-toast")
   errorToast.classList.add("show")
   setTimeout(()=>{
      errorToast.classList.remove("show")
   },3000)
return;

}

   sendBtn.innerText="Sending..."
   sendBtn.disabled=true
   let params={
      name:document.querySelector("#name").value,
      email:document.querySelector("#email").value,
      message:document.querySelector("#message").value,
      number:document.querySelector("#number").value
   }
   emailjs.send(
      "service_g04k1lr",
      "template_1c9a4bd",
      params
   )
   .then(function(){
      let toast=document.getElementById("toast")
      toast.classList.add("show")
      setTimeout(()=>{
         toast.classList.remove("show")
      },3000)
      form.reset()
      sendBtn.innerText="Send Message"
      sendBtn.disabled=false
   })
   .catch(function(error){
      alert("Failed To Send Message")
      console.log(error)
      sendBtn.innerText="Send Message"
      sendBtn.disabled=false

   })
})

// let navLinks = document.querySelectorAll(".nav-link")

let navCollapse = document.querySelector(".navbar-collapse")

navLinks.forEach((link)=>{

   link.addEventListener("click",()=>{

      let bsCollapse = new bootstrap.Collapse(navCollapse,{
         toggle:false
      })

      bsCollapse.hide()

   })

})



})


