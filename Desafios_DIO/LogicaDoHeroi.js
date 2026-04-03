class Heroi {
    constructor(nome , idade , tipo){
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }
    atacar(){
        let ataque;

        switch(this.tipo.toLowerCase()){
            case "guerreiro":
                ataque = "espada";
                break;
            case "mago":
                ataque = "magia";
                break;
            case "arqueiro":
                ataque = "arco e flecha";
                break;
                case "ninja":
                ataque = "shurikens";
                break;
                case "monge":
                ataque = "punhos";
                break;
                default:
                ataque = "ataque desconhecido";
        
            }
            console.log(`O ${this.tipo} ataca com ${ataque}!`);
    }
}

const heroi1 = new Heroi("Gallahad", 87, "Guerreiro");
const heroi2 = new Heroi("Gandalf", 2019, "Mago");
const heroi3 = new Heroi("Legolas", 2931, "Arqueiro");
const heroi4 = new Heroi("Gabimaru", 32, "Ninja");
const heroi5 = new Heroi("Lee", 32, "Monge");

const grupoDeHerois = [heroi1, heroi2, heroi3, heroi4, heroi5];

console.log("Grupo de Heróis:");

for (let i = 0; i < grupoDeHerois.length; i++) {
  grupoDeHerois[i].atacar();
}
