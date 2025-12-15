const colorPicker = document.getElementById("color-picker");
const copyBtn = document.querySelector(".copyBtn");
const colorBox = document.querySelector(".color-box");
const message = document.querySelector(".message");
const inputFile = document.getElementById("inputFile");
const imgBox = document.querySelector(".imgBox");

colorPicker.addEventListener("input", ()=>{
    colorBox.style.backgroundColor = colorPicker.value;
})

copyBtn.addEventListener("click", ()=>{
    const colorCode = colorPicker.value;

    navigator.clipboard.writeText(colorCode)
    .then(()=>{
    message.innerText = `Copied: ${colorCode}`;
    })
    .catch(()=>{
        message.innerText = `Failed to Copy!`;
        message.style.color = "red";
    })
})

inputFile.addEventListener("change",()=>{
    const file = inputFile.files[0];
    if(file){
        const reader = new FileReader();
        reader.onload = function(e){
            imgBox.style.backgroundImage = `url('${e.target.result}')`;
            imgBox.style.backgroundSize = "cover" ;
            imgBox.style.backgroundPosition = "center";
        };
        reader.readAsDataURL(file);
    };
});