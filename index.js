// selecting Element

var poppupoverlay = document.querySelector('.overlay');
var poppupbox = document.querySelector('.poppup-box');
var addpoppupbutton = document.getElementById('add-poppup');

// function 
 
addpoppupbutton.addEventListener('click',function(){
    poppupoverlay.style.display = 'block';
    poppupbox.style.display = 'block';
})


// selecting element

var cancelpoint = document.getElementById("cancel-book")

cancelpoint.addEventListener('click', function(event) {
    event.preventDefault(); 
    poppupoverlay.style.display = 'none';
    poppupbox.style.display = 'none';
})

// select container,add-book,book-name,author-name,book-description-input

var container = document.querySelector('.container');
var addbook = document.getElementById('add-book');
var bookname = document.getElementById('book-name');
var authorname = document.getElementById('author-name');
var bookdescription = document.getElementById('book-description-input');

// add event listener to add-book button

addbook.addEventListener('click',function(event){
    event.preventDefault();
    var div = document.createElement('div');
    div.setAttribute('class', 'book-container');
    div.innerHTML =
     `<h2>${bookname.value}</h2>
     <h5>${ authorname.value}</h5>
     <p>${bookdescription.value}</p>
     <button onclick='deletebtn(event)'>Delete</button>`;

    container.append(div);
    poppupoverlay.style.display = 'none';
    poppupbox.style.display = 'none';
    
})

// delete button function

function deletebtn(event) {
    event.target.parentElement.remove();
}
