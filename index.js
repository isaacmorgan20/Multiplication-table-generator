        let t = document.getElementById("write")
        let v = document.getElementById("see")
        let y = document.getElementById("go")
        let c = document.getElementById("so")
        let back = document.getElementById("back")
        let quick = document.getElementById("quick")
        let bac = document.getElementById("bac")
        let previous = document.getElementById("previous")

        function answer(){    
            for(let g = 1; g <= 12; g++){
                v.innerHTML+=(`${t.value} x ${g} = ${t.value * g} <br>`) 
                y.innerHTML=(`${t.value}x Table `)
                c.disabled = false                
            }
            t.value = "";
            c.disabled = true;
            c.style.background="green"
            c.style.cursor= "not-allowed"
        }

        function reset(){
            y.innerHTML= " "
            v.innerHTML=" "
            t.value = ""
            c.disabled = false
            c.style.background= "blue"  
            c.style.cursor="default"
        }

        back.addEventListener("click", () => {
            select.style.display= "block"
            multi.style.display= "none"
        })

        quick.addEventListener("click", () => {
            multi.style.display= "none"
            factor.style.display= "block"
            select.style.display="none"
        })

        bac.addEventListener("click", () =>{
            select.style.display="block"
            factor.style.display="none"
        })

        previous.addEventListener("click", () => {
            first.style.display= "block"
            select.style.display="none"
        })

        let first = document.getElementById("first")
        let start = document.getElementById("start")
        let select = document.getElementById("select")
        let multi = document.getElementById("multi")
        let table = document.getElementById("table")
       

        start.addEventListener("click", () => {
            select.style.display = "block";
            first.style.display= "none"
        })

        table.addEventListener("click", () =>{
            multi.style.display= "block"
            select.style.display ="none"
        })

        let get = document.getElementById("get")
        let sea = document.getElementById("sea")
        let bt = document.getElementById("bt")
        let ft = document.getElementById("ft")
        let factor = document.getElementById("factor")
        let cl = document.getElementById("cl")
        let quite = document.getElementById("quite")
        let multip = document.getElementById("multip")
        let add = document.getElementById("add")

        bt.addEventListener("click", () => {
            let gt = get.value
            let fact = []
            for(let y = 1; y <= gt; y++){
                if(gt % y === 0){
                    fact.push(y)
                };
            };
            ft.innerHTML=(`Factors of ${gt}`)
            sea.innerHTML= (`${gt} = {${fact}}`)
            get.value=""
            return fact  
        })

        cl.addEventListener("click", () =>{
            get.value= ""
            ft.innerHTML=""
            sea.innerHTML=""
        })

        quite.addEventListener("click", () =>{
            alert("Not functioning yet")
        })

        multip.addEventListener("click", () =>{
            alert("Nothing in here")
        })

        add.addEventListener("click", () =>{
            alert("Coming soon")
        })
       


        

       
            