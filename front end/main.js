

// using id selector 
const mainTitle = document.getElementById("main-title");
mainTitle.textContent = "To-Do List!"; // Modifying the text content of the element
mainTitle.style.color = "blue"; // Changing the text color
console.log("JavaScript is running!");
console.log(mainTitle.textContent);


//using class  selector 
const paragraphs = document.querySelector(".cool");
paragraphs.textContent = "Welcome! Add as many Tasks as you like."
paragraphs.style.fontSize = "20px"; // Changing the font size7  
paragraphs.style.color = "blue"; // Changing the text color
const heading_1 = document.querySelector("h1#main-title ");
heading_1.style.textAlign = "center";




const image = document.getElementById("random-img");
image.src = "https://picsum.photos/300"; // Changing the image source
image.alt = "Random placeholder image"; // Changing the alt text
image.style.width = "200px";
image.style.height = "200px"; // Maintaining aspect ratio

const a_link = document.querySelector("a#google-link");
a_link.href = "https://www.google.com"; // Changing the link URL


//generatingg an event listener   
const button_1 = document.getElementById("add-comment-btn");
button_1.addEventListener("click", clickFunction);
let count = 0;

function clickFunction(){
    const inputValue = document.getElementById("comment-input").value;

//taking the value from select dropdown menu
const dropDown = document.getElementById("choices").value;



    /*STEP 1 */const addedComment = document.createElement("li");
             
                addedComment.setAttribute("data-time", new Date().toISOString());

      if (dropDown === "low") {
    addedComment.style.color = "green";
  } else if (dropDown === "medium") {
    addedComment.style.color = "orange";
  } else if (dropDown === "high") {
    addedComment.style.color = "red";
  }
    /*STEP 2 */ const assignValue = document.createTextNode(inputValue);
    /*STEP 3 */ addedComment.appendChild(assignValue);


  const timeSpan = document.createElement("span");
  timeSpan.classList.add("time");
  timeSpan.style.fontSize = "12px";
  timeSpan.style.marginLeft = "10px";
  timeSpan.style.color = "gray";
  timeSpan.textContent = `(${new Date().toLocaleTimeString()})`;

  addedComment.appendChild(timeSpan);


 const deleteBtn = document.createElement("span");
  deleteBtn.textContent = " ❌"; // Using a cross mark as the delete button
  deleteBtn.style.cursor = "pointer";
  deleteBtn.style.color = "black";
  

   deleteBtn.addEventListener("click", function () {
    addedComment.remove();
    count--;
  });

    addedComment.appendChild(deleteBtn);//






   document.getElementById("comments").appendChild(addedComment);
   
   count++;

   if (count === 5){
    button_1.removeEventListener("click", clickFunction);
    console.log("Event listener removed after 5 comments");
   }

}

 

const coloring = document.getElementById("comments");
coloring.addEventListener("click", colorList);


function colorList(event){

   if (event.target.tagName === "LI") {
       event.target.style.textDecoration = "line-through";
        const timeStamp = event.target.getAttribute("data-time");
       console.log("List item clicked:", event.target.textContent, "Timestamp:", timeStamp);
   }
}



const clearBtn = document.getElementById("clear-comments-btn");
clearBtn.addEventListener("click", clearAllComments);

function clearAllComments(){
    const commentsList = document.getElementById("comments");
    commentsList.innerHTML = "";
    count = 0 ;
    button_1.addEventListener("click", clickFunction);
    console.log("All comments cleared and event listener re-added.", count);
}




