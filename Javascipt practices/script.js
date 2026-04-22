function add(){
    let a=Number(document.getElementById("num1").value);
    let b=Number(document.getElementById("num2").value);
    let sum=a+b;
    document.getElementById("result").innerHTML="Result:"+sum;
}
function clearData(){
    document.getElementById("num1").value="";
    document.getElementById("num2").value="";
    document.getElementById("result").innerHTML="";
}