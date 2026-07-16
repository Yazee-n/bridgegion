/* =====================================
   BRIDGEON ADMIN PANEL JS
===================================== */


/* GOOGLE APPS SCRIPT URL */

const SCRIPT_URL =
"https://script.google.com/macros/s/AKfycbzhOYhQRXBAwtRi-c3mWEFDS0q4gnh2sUByAHVhK9yTF7bVeAJXw2Pu146f5TSW8TbqoA/exec";



/* ADMIN PASSWORD */

const ADMIN_PASSWORD = "1234";


let leads = [];





/* =====================
   LOGIN
===================== */


function login(){


    const password =
    document.getElementById("password").value;



    if(password === ADMIN_PASSWORD){


        document.getElementById("loginBox").style.display="none";


        document.getElementById("dashboard").style.display="block";


        loadLeads();


    }

    else{


        alert("WRONG PASSWORD");


    }


}







/* =====================
   LOAD LEADS
===================== */


async function loadLeads(){


    try{


        const response =
        await fetch(SCRIPT_URL);



        leads =
        await response.json();



        updateDashboard();


        displayLeads(leads);



    }


    catch(error){


        console.log(error);


        alert("FAILED TO LOAD LEADS");


    }


}








/* =====================
   DASHBOARD COUNT
===================== */


function updateDashboard(){



    document.getElementById("totalLeads")
    .innerText =
    leads.length;





    document.getElementById("newLeads")
    .innerText =

    leads.filter(

        lead =>
        lead["STATUS"] === "NEW"

    ).length;






    document.getElementById("convertedLeads")
    .innerText =

    leads.filter(

        lead =>
        lead["STATUS"] === "CONVERTED"

    ).length;



}









/* =====================
   DISPLAY LEADS
===================== */


function displayLeads(data){



const table =
document.getElementById("leadTable");



table.innerHTML="";





data.forEach(lead=>{


const row =
document.createElement("tr");





row.innerHTML = `


<td>${lead["LEAD ID"] || ""}</td>

<td>${lead["DATE"] || ""}</td>

<td>${lead["NAME"] || ""}</td>

<td>${lead["PHONE"] || ""}</td>

<td>${lead["DISTRICT"] || ""}</td>

<td>${lead["CATEGORY"] || ""}</td>

<td>${lead["SUBCATEGORY"] || ""}</td>

<td>${lead["BUDGET"] || ""}</td>

<td>${lead["CONTACT TIME"] || ""}</td>

<td>${lead["REQUIREMENT"] || ""}</td>



<td>


<select class="status">


<option ${lead["STATUS"]=="NEW"?"selected":""}>
NEW
</option>


<option ${lead["STATUS"]=="VERIFIED"?"selected":""}>
VERIFIED
</option>


<option ${lead["STATUS"]=="SENT TO CLIENT"?"selected":""}>
SENT TO CLIENT
</option>


<option ${lead["STATUS"]=="CONVERTED"?"selected":""}>
CONVERTED
</option>


<option ${lead["STATUS"]=="REJECTED"?"selected":""}>
REJECTED
</option>


</select>


</td>




<td>${lead["ASSIGNED COMPANY"] || ""}</td>

<td>${lead["FOLLOW UP DATE"] || ""}</td>

<td>${lead["NOTES"] || ""}</td>



`;



table.appendChild(row);



});



}








/* =====================
   SEARCH
===================== */


document
.getElementById("search")
.addEventListener(
"input",
function(){



const value =
this.value.toLowerCase();




const filtered =

leads.filter(lead =>


JSON.stringify(lead)
.toLowerCase()
.includes(value)


);



displayLeads(filtered);



});









/* =====================
   STATUS FILTER
===================== */


document
.getElementById("statusFilter")
.addEventListener(
"change",
function(){



const value =
this.value;




if(value === "ALL"){


    displayLeads(leads);


}


else{


    const filtered =

    leads.filter(

        lead =>

        lead["STATUS"] === value

    );



    displayLeads(filtered);



}



});