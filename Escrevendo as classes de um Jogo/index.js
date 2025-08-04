
class infoDOpersonagem{
    constructor(nome,idade,tipo){
        this.nome = nome
        this.idade = idade
        this.tipo = tipo
    }


    atacar(){
        const ataques=["magia","espada","artes marciais","shuriken"]
        if(this.tipo == "mago"){
            console.log(`O herói ${this.nome} do tipo  ${this.tipo} atacou usando ${ataques[0]}`)
        }else if (this.tipo=="guerreiro"){
            console.log(`O herói ${this.nome} do tipo  ${this.tipo} atacou usando ${ataques[1]}`)
        }else if (this.tipo=="monje"){
            console.log(`O herói ${this.nome} do tipo  ${this.tipo} atacou usando ${ataques[2]}`)
        }else if (this.tipo=="ninja"){
            console.log(`O herói ${this.nome} do tipo  ${this.tipo} atacou usando ${ataques[3]}`)
        }
    }
}

let hero = new infoDOpersonagem ("Supreme",15,"ninja")

hero.atacar()