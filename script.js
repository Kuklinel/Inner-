function tch(){
  //переменная которая хранит/управляет элемент с id="name"
  let go = document.getElementById("name");
  // value1 - переменная, которая управляет ЗНАЧЕНИЕМ тега input с id="name".
  value1 = go.value;
  
  let table = document.getElementById("text");
  table.innerHTML = value1;
}

function up(){
  //variable - переменная, которая хранит/управляет элемент с id="point"
  let variable1  = document.getElementById("point");
  //меняем атрибут src на то, что указано в кавычках
  variable1.setAttribute("src","https://cdn-icons-png.flaticon.com/256/3536/3536520.png")
  
}
function out(){
  let variable3  = document.getElementById("point");
  variable3.setAttribute("src","https://cdn-icons-png.flaticon.com/256/3536/3536465.png")
}




//innerHTML -меняет или добавляет текст в тег
function touch(){
  let text = "DOM - Document Object Model"//сщздаем переменную, которая хранит строку
  let variable = document.getElementById("one")//создаем переменную, которая хранит/управляет элемент с id="two"
  variable.innerHTML = text; //меняем содержимое элемента с id="two" на содержимое переменной text
  let variable2 = document.getElementById("two")
  variable2.innerHTML = "New text"
}