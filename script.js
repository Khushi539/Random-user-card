 
 document.querySelector("button").addEventListener("click", myFunction); 
    async function myFunction(){
    try{ //show loading state
        document.getElementById("userName").textContent = "Loading....";
        document.getElementById("userEmail").textContent= "";
        document.getElementById("userImage").src= "";
       
        //fetch API
        const responce = await fetch("https://randomuser.me/api/");
        const data = await responce.json();

       //Extract data
       const user = data.results[0];
       const fullName = user.name.first + user.name.last;
       console.log("addition is",2+2);
       console.log(`addition is ${2+2}`);
       const  email = user.email;
       const phone = user.phone;
       const location = `${user.location.city}${user.location.country}`;
       const imageUrl  = user.picture.large;


       //update card
       document.getElementById('userName').textContent= `my name is ${user.name.first} ${user.name.last}`;

       document.getElementById('userEmail').textContent= email;
       document.getElementById('userPhone').textContent= phone;
       document.getElementById('userLocation').textContent= location;
       document.getElementById('userImage').src= imageUrl;
    }catch(error){
       
        //handle errors
        document.getElementById('userName').textContent = "error loading user";
        document.getElementById('userEmail').textContent = "";
        document.getElementById('userPhone').textContent= "";
       document.getElementById('userLocation').textContent= "";
        document.getElementById('userImage').src = "";
        console.log("error",error);
    }
 }

