fetch('https://official-joke-api.appspot.com/random_joke')
.then((response)=>{
    if(!response.ok){
        alert("Incorrect!")
        return
    }
    return response.json();

})
.then( data=>{
    console.log("setup:",data.setup);
    console.log("punchline:",data.punchline);
})