async function checkar(event) {
    event.preventDefault();
    const usertiped = document.getElementById("user").value
    const passtiped = document.getElementById("pass").value
    const p = document.getElementById("p")
    const server = await fetch("http://localhost:3000/login", {
        method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({user: usertiped, pass: passtiped})

    })
    p.textContent = "Conectando..."
    if(!server.ok){
        p.textContent = "Algo deu erro no server, talvez o problema seja porque você não colocou nada nas credidenciais!!"
        return false;
    }
    else{
        const data = await server.json()
        if(data.id == "2"){
            p.textContent = "Loggou!"   
            return true;

        }
        else{
            p.textContent = "Algo deu errado tente novamente"
            return false;
        }
    }
    
}

async function remama() {
    const datatrue = await checkar(event)
    if(datatrue){
        const data2 = await fetch("http://localhost:3000/login")
        const dados = await data2.json()
        p.textContent = JSON.stringify(dados)
    }
}