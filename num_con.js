// Base selection buttons
const baseButtons = document.querySelectorAll(".base-btn");

// Output elements
const binaryResult = document.querySelector("#binaryResult");
const octalResult = document.querySelector("#octalResult");
const decimalResult = document.querySelector("#decimalResult");
const hexResult = document.querySelector("#hexResult");

// Error message
const errorMessage = document.querySelector("#errorMessage");

// Clear button
const clearBtn = document.querySelector("#clearBtn");

// Copy buttons
const copyButtons = document.querySelectorAll(".copy-btn");

let selectedBase="dec";

baseButtons.forEach(baseButton =>{
  baseButton.addEventListener("click", ()=>{

    baseButtons.forEach(button =>{
    button.classList.remove("active");
    });
    
    selectedBase=baseButton.id;
    baseButton.classList.add("active");

    calculate();
  });
});

function showError(){
  errorMessage.innerHTML="";
  errorMessage.innerHTML="Not a Valid number";
  errorMessage.style.display = "block";

  decimalResult.innerText="--";
  binaryResult.innerText="--";
  octalResult.innerText="--";
  hexResult.innerText="--";
}

function showNums(decNum, binNum, octNum, hexNum){
  decimalResult.innerHTML=`${decNum}`;
  binaryResult.innerHTML=`${binNum}`;
  octalResult.innerHTML=`${octNum}`;
  hexResult.innerHTML=`${hexNum}`;
  
}

function convertToDiffBase(convertedNum, base){
  if(convertedNum===0){
    return 0;
  }
  
  let remainders=[];

  while(convertedNum!==0){
    remainders.push(convertedNum%base);
    
    convertedNum=Math.floor(convertedNum/base);
  }

  let output="";

  for(let i=remainders.length-1; i>=0; i--){
    if(remainders[i]===10){
      output+="A";
    }else if(remainders[i]===11){
      output+="B";
    }else if(remainders[i]===12){
      output+="C";
    }else if(remainders[i]===13){
      output+="D";
    }else if(remainders[i]===14){
      output+="E"
    }else if(remainders[i]===15){
      output+="F";
    }else{
      output+=remainders[i];
    }
  }

  console.log(output);

  return output;
}

function convertToDec(numberInput, base){
  let values=[];

  for(let char of numberInput){
    if(char==="A" || char==="a"){
      values.push(10);
    }else if(char==="B" || char==="b"){
      values.push(11);
    }else if(char==="C" || char==="c"){
      values.push(12);
    }else if(char==="D" || char==="d"){
      values.push(13);
    }else if(char==="E" || char==="e"){
      values.push(14);
    }else if(char==="F" || char==="f"){
      values.push(15);
    }else{
      values.push(Number(char));
    }
  }

  console.log(values);

  let convertedNum=0;

  for(let i=0; i<values.length; i++){
    let value=values[i];
    let currNum=value*base**(values.length-1-i);
    convertedNum+=currNum;
  }

  console.log(convertedNum);

  return convertedNum;
}

function calculate(){
  // Input
  const numberInput = document.querySelector("#numberInput");

  let isValid=true;

  if(selectedBase==="bin"){
    isValid=/^[01]+$/.test(numberInput.value);
  }else if(selectedBase==="oct"){
    isValid=/^[0-7]+$/.test(numberInput.value);
  }else if(selectedBase==="dec"){
    isValid=/^[0-9]+$/.test(numberInput.value);
  }else if(selectedBase==="hex"){
    isValid=/^[0-9, A-F]+$/.test(numberInput.value);
  }

  if(isValid===false){
    showError();
    return;
  }else{
    errorMessage.innerHTML="";
  }

  let convertedNum=numberInput.value;

  if(selectedBase==="bin"){
    convertedNum=convertToDec(numberInput.value, 2);
  }else if(selectedBase==="oct"){
    convertedNum=convertToDec(numberInput.value, 8);  
  }else if(selectedBase==="hex"){
    convertedNum=convertToDec(numberInput.value, 16);
  }

  let decNum=convertedNum;

  let binNum=convertToDiffBase(convertedNum, 2);
  let octNum=convertToDiffBase(convertedNum, 8);
  let hexNum=convertToDiffBase(convertedNum, 16);

  showNums(decNum, binNum, octNum, hexNum);
}

document.querySelector("#numberInput").addEventListener("input", ()=>{
  calculate();
});

clearBtn.addEventListener("click", ()=>{
  decimalResult.innerText="--";
  binaryResult.innerText="--";
  octalResult.innerText="--";
  hexResult.innerText="--";
  document.querySelector("#numberInput").value="";
});