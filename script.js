/* =========================================
   BRIDGEON - SCRIPT.JS
   SMART FORM + GOOGLE SHEETS VERSION
========================================= */


/* =====================
   GOOGLE APPS SCRIPT URL
===================== */

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwKkSv3tCl1IUN_16dhlNE_XLZopYgC7CvZDADlMYD6GEcumxiogORVij8dqs1CnItWdw/exec";



/* =====================
   SMOOTH SCROLL
===================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if(target){

            e.preventDefault();

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});





/* =====================
   CATEGORY DATA
===================== */


const categoryData = {


    "Interior Design":[

        "Full Home Interior",
        "Modular Kitchen",
        "Bedroom Interior",
        "Office Interior",
        "Renovation",
        "Other"

    ],



    


    "Wedding Services":[

        "Photography",
        "Videography",
        "Makeup",
        "Decoration",
        "Catering",
        "Wedding Planner",
        "Other"

    ],


    "Real Estate":[

        "Buy Property",
        "Sell Property",
        "Rent Property",
        "Home Loan",
        "Property Valuation",
        "Other"

    ],


    "Education":[

    "Online Course",
    "School Admission",
    "College Admission",
    "Tuition",
    "Skill Training",
    "Professional Course",
    "Other"

    
    ]

};





/* =====================
   DYNAMIC SUBCATEGORY
===================== */


const categorySelect =
document.getElementById("category");


const subcategorySelect =
document.getElementById("subcategory");



if(categorySelect && subcategorySelect){


    categorySelect.addEventListener(
        "change",
        function(){


            const selectedCategory = this.value;


            subcategorySelect.innerHTML = `

            <option value="">
            Select Subcategory
            </option>

            `;



            if(categoryData[selectedCategory]){


                categoryData[selectedCategory].forEach(
                    item => {


                        const option =
                        document.createElement("option");


                        option.value = item;

                        option.textContent = item;


                        subcategorySelect.appendChild(option);


                    }
                );


            }


        }

    );


}





/* =====================
   LEAD ID GENERATOR
===================== */


function generateLeadID(){


    const year =
    new Date().getFullYear();


    const number =
    Math.floor(Math.random()*90000)+10000;


    return `BR-KER-${year}-${number}`;


}






/* =====================
   FORM SUBMISSION
===================== */


const form =
document.getElementById("bridgeonForm");



if(form){


form.addEventListener(
"submit",
async function(e){


e.preventDefault();




const phone =
document.getElementById("phone")
.value
.trim();



const phoneRegex =
/^[6-9]\d{9}$/;



if(!phoneRegex.test(phone)){


    alert(
    "Please enter valid Indian mobile number"
    );


    return;

}




const consent =
document.getElementById("consent").checked;



if(!consent){


    alert(
    "Please accept consent"
    );


    return;

}





const leadData = {


    leadID:
    generateLeadID(),


    date:
    new Date().toLocaleString(),


    name:
    document.getElementById("name")
    .value
    .trim(),


    phone:
    phone,


    district:
    document.getElementById("district")
    .value,


    category:
    document.getElementById("category")
    .value,


    subcategory:
    document.getElementById("subcategory")
    .value,


    budget:
    document.getElementById("budget")
    .value,


    contactTime:
    document.getElementById("contactTime")
    .value,


    requirement:
    document.getElementById("requirement")
    .value
    .trim()


};






try{


const response = await fetch(

    SCRIPT_URL,

    {

        method:"POST",

        body:JSON.stringify(leadData)

    }

);



const result =
await response.json();



console.log(
"Server Response:",
result
);






if(result.success){


    alert(

    `Thank you!

Your Reference ID:
${leadData.leadID}`

    );



    form.reset();



    subcategorySelect.innerHTML = `

    <option value="">
    Select Subcategory
    </option>

    `;



}




else{


    if(result.message === "Duplicate lead"){


        alert(

        "This requirement was already submitted."

        );


    }


    else{


        alert(

        "Something went wrong!"

        );


    }


}





}



catch(error){


console.error(error);



alert(

"Unable to submit. Try again."

);


}




});


}





console.log(
"Bridgeon Smart Form Connected"

);

function selectCategory(category){


    const categorySelect =
    document.getElementById("category");


    categorySelect.value = category;


    categorySelect.dispatchEvent(
        new Event("change")
    );


    document
    .getElementById("lead-form")
    .scrollIntoView({

        behavior:"smooth"

    });


}