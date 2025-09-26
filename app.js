function validateForm(event) {
    event.preventDefault(); 

    let name=document.getElementById("Name").value;
    let surname=document.getElementById("Surname").value;
    let email=document.getElementById("Email").value;
    let photo=document.getElementById("Photo").files[0];

    if(name==="" || surname==="" || email==="" || photo===""){
        alert("Zehmet olmasa butun xanalar doldurun");
        return false;
    }
       
    document.getElementById("ShowName").innerText="Name: "+name;
    document.getElementById("ShowSurname").innerText="Surname: "+surname;
    document.getElementById("ShowEmail").innerText="Email: "+email;
    
    if(photo){
        const imgUrl=URL.createObjectURL(photo);
        document.getElementById("Showimg").src=imgUrl;
    }
    
    return true;
   
}
