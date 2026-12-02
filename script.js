function operate(num1,op,num2){
    switch(op){
      case '+':return num1 + num2;
      case '-':return num1 - num2;
      case '*':return num1 * num2;
      case '/':return num1 / num2;   
    }
}

function handleDisplay(list){
  let str = '';
  for(num of list){str+=num;}
  display.textContent = str;
}

function partition(arr){
  const len = arr.length;
  let partition = [];
  let num = '';
  for(let i=0;i<len;i++){
    const part = arr[i];
    // console.log(part);
    if(operator.includes(part)){
      partition.push(Number(num));
      partition.push(part);
      num = '';
    }else if(i==len-1){
      num += part;
      partition.push(Number(num));
    }else{
      num += part;
    }
  }
  return partition;
}

function evaluate(arr){
  const parted = partition(arr);
  // console.log('partitioned : ' +parted);
  //checking for high prior operator = 1
  if(parted.length<=1)return parted;
  let i=0;
  while(i<parted.length){
    if(parted[i]==='*'||parted[i]==='/'){
      let calculated = operate(parted[i-1],parted[i],parted[i+1])
      parted.splice(i-1,3,calculated)
    }else{
    i++; 
    }
  }
  //for low prior operator
  i=0;
  while(i<parted.length){
    if(parted[i]==='+'||parted[i]==='-'){
      let calculated = operate(parted[i-1],parted[i],parted[i+1])
      parted.splice(i-1,3,calculated)
    }else{
      i++;
    }
  }
  input=[Number(parted[0].toFixed(2))];
  handleDisplay(input);
}

//Handle when button clicked
function handleNumkey(btn){
  btn.addEventListener('click',()=>{
    let clicked = btn.textContent;
    if(btn.id==='clearkey'){input = [];everCalculated=false;isDecimal=false;}; //Logic clear button
    if(btn.id==='numkey'){
      if(everCalculated===true){input.pop();everCalculated=false;};
      input.push(btn.textContent); //logic for numebr button
    }
    if(btn.id==='opkey'){
      if(input.length<=0 && !(btn.textContent==='-') || (input[input.length-1]==='-') || (isDecimal===true && btn.textContent==='.')){
        return;
      }else if(operator.includes(input[input.length-1])){
        input.pop(); //delete last added operator
        input.push(btn.textContent);
      }else{
        input.push(btn.textContent);
        if(btn.textContent==='.'){
          isDecimal=true;
        }else{
          isDecimal=false;
        }
      }
      everCalculated=false;
    }
    handleDisplay(input);
    // console.log("Pressed "+ btn.textContent)
  });
}

function handleSubmit(){
  // console.log("Input value : "+ input);
  everCalculated = true;
  isDecimal=false;
  evaluate(input);
}

let input = [];
let everCalculated = false;
let isDecimal = false;
const operator = ['+','-','*','/'];
const button = document.querySelectorAll('.key');
const submit = document.getElementById('submit');
const display = document.getElementById('display');

button.forEach(handleNumkey);
submit.addEventListener("click",handleSubmit);