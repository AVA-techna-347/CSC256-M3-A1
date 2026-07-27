//===[Variables]===\\

//Slideshow Arrays
let arrLegoVdo = [
    "./videos/3DS-aa-01.mp4",
    "./videos/3DS-aa-02.mp4",
    "./videos/3DS-aa-03.mp4",
    "./videos/3DS-ab-11.mp4",
    "./videos/3DS-ab-12.mp4",
    "./videos/01. Set scene aa-01.mov",
    "./videos/02. Andrew Maxwell's Takeover.mov",
    "./videos/03. Flying scene-test 1 (step 2).mov",
    "./videos/04. Makayia's Dream House.mov",
    "./videos/05. The CuboDrone Incident (Seg 1,2).mp4"
];let arrLegoImg = [
    "./images/lego/Family House [31012].jpg",
    "./images/lego/Log Cabin [5766] (structure 1).jpg",
    "./images/lego/Melting room [70801].jpg",
    "./images/lego/Lego Ecocity attempt.JPG",
    "./images/lego/tree design 1.jpg",
    "./images/lego/lego pink kitchen with woman.jpg",
    "./images/lego/lego robotic scanner.jpg",
];let arrMcImg = [
    "./images/minecraft/Makava at sunrise.png",
    "./images/minecraft/Inventor Makava at sunrise.png",
    "./images/minecraft/Lagoon Island (developed).png",
    "./images/minecraft/Cynical Makava stomping.png",
    "./images/minecraft/Makava on couch (aux home).png",
    "./images/minecraft/Makava on horse at outpost.png",
    "./images/minecraft/Makava on horse.png",
    "./images/minecraft/Makava's Winter house.png",
    "./images/minecraft/StarWolf021's winter house.png",
    "./images/minecraft/Pink Makava (prime house).png",
    "./images/minecraft/Pink Makava in amethyst meditation room.png",
    "./images/minecraft/Pink Makava in Azalea forest.png",
    "./images/minecraft/sunrise.png",
    "./images/minecraft/Winter Makava dancing (in winter house).png",
    "./images/minecraft/Winter Makava in crops waving.png",
    "./images/minecraft/Winter Makava.png",
    "./images/minecraft/Winter village (old concept).png"
];
//Description Arrays
let arrLegoVdoTxt = [
    "01: My first Lego Motion Picture: Robo Birds",
    "02: Test Video aa-01-a: Robo Blue-J Transformation",
    "03: Test Video aa-01-b: Robo Blue-J Transformation (Slowed)",
    "04: MicroManager repair P1",
    "05: MicroManager repair P2",
    "06: First Simulation Platform Video",
    "07: Andrew Maxwell's Takeover",
    "08: Test Video ab-01: Flying scene",
    "09: Makava's Dream House (Dream Lego Set 31012)",
    "10: The CuboDrone Incedent Part 1 (segment 1 and 2)"
];let arrLegoImgTxt = [
    "01. (iStock) Family House [31012]",
    "02. (iStock) Log Cabin [5766]",
    "03. (iStock) Melting Room [70801]",
    "04. First Lego Ecocity",
    "05. Tree Design 1",
    "06. (iStock) Lego pink kitchen with woman",
    "07. (iStock) Lego Robotic Scanner"
];let arrMcImgTxt = [
    "01. Makava at Sunrise",
    "02. Inventor Makava at Sunrise",
    "03. Lagoon Island (Developed)",
    "04. Cynical Makava Stomping",
    "05. Makava on Couch at auxiliary house",
    "06. Makava on horse at outpost",
    "07. Makava on horse",
    "08. Makava's Winter house",
    "09. StarWolf021's winter house",
    "10. Pink Makava at prime house",
    "11. Pink Makava in amethyst meditation room",
    "12. Pink Makava in Azalea forest",
    "13. Sunrise",
    "14. Winter Makava dancing in winter house",
    "15. Winter Makava in crops waving",
    "16. Winter Makava",
    "17. Winter village from old concept village grid"
];
let indexMcImg = 0;
let indexLegoVdo = 0;
let indexLegoImg = 0;

//===[Functions]===\\

//---Display---\\
function minecraftImgDisplay(index){
    let minecraftImgSlide = document.getElementById("minecraftImgSlide");
    let minecraftImgTxt = document.getElementById("minecraftImgTxt");
    minecraftImgSlide.src = arrMcImg[index];
    minecraftImgTxt.innerHTML = arrMcImgTxt[index];
}function legoVdoDisplay(index){
    let legoVdoSlide = document.getElementById("legoVdoSlide");
    let legoVdoTxt = document.getElementById("legoVdoTxt");
    legoVdoSlide.src = arrLegoVdo[index];
    legoVdoTxt.textContent = arrLegoVdoTxt[index];
    legoVdoSlide.load();
}function legoImgDisplay(index){
    let legoImgSlide = document.getElementById("legoImgSlide");
    let legoImgTxt =document.getElementById("legoImgTxt")
    legoImgSlide.src = arrLegoImg[index];
    legoImgTxt.innerHTML = arrLegoImgTxt[index];
}

//---Cycle---\\
//--Minecraft--\\
function mcImgPrev(){
    indexMcImg--;
    if (indexMcImg < 0){
        indexMcImg = arrMcImg.length - 1;
    }
    minecraftImgDisplay(indexMcImg);
}function mcImgNext(){
    indexMcImg ++;
    if (indexMcImg >= arrMcImg.length){
        indexMcImg = 0;
    }
    minecraftImgDisplay(indexMcImg);
}
//--Lego Video--\\
function legoVdoPrev(){
    indexLegoVdo--;
    if (indexLegoVdo < 0){
        indexLegoVdo = arrLegoVdo.length - 1;
    }
    legoVdoDisplay(indexLegoVdo);
}function legoVdoNext(){
    indexLegoVdo++;
    if (indexLegoVdo >= arrLegoVdo.length){
        indexLegoVdo = 0;
    }
    legoVdoDisplay(indexLegoVdo);
}
//--Lego Image--\\
function legoImgPrev(){
    indexLegoImg--;
    if (indexLegoImg < 0){
        indexLegoImg = arrLegoImg.length - 1;
    }
    legoImgDisplay(indexLegoImg);
}function legoImgNext(){
    indexLegoImg++;
    if (indexLegoImg >= arrLegoImg.length){
        indexLegoImg = 0;
    }
    legoImgDisplay(indexLegoImg);
}

/**
function callAllFunctions(obj, defaultArgs = []){
    const results ={};
    for(const key of Object.keys(obj)){
        const value = obj[key];
        if(typeof value === "function"){
            const numParam = value.length; // (numParam = paramCount in ex)
            if(numParam > 0){
                try{
                    const args = defaultArgs.length >= numParam
                        ? defaultArgs.slice(0, numParam)
                        :Array(numParam).fill(undefined);
                }catch(err){
                    results[key] = 'Error calling function: ${err.message}';
                
                }
            }
        }
    }
    return results;
}/**/
/**
const output = callAllFunctions(
    {minecraftImgDisplay, legoVdoDisplay, legoImgDisplay},
    [indexMcImg, indexLegoVdo, indexLegoImg]
);/**/

//===[Function Calls]===\\

//callAllFunctions({minecraftImgDisplay, legoVdoDisplay, legoImgDisplay},[indexMcImg, indexLegoVdo, indexLegoImg]);
/**
minecraftImgDisplay(indexMcImg);
legoVdoDisplay(indexLegoVdo);
legoImgDisplay(indexLegoImg);
/**/