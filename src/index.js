class Heroi {
    constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
}

atacar() {
    let ataque = "";

    if (this.tipo === "mago") {
    ataque = "usou magia";
    } else if (this.tipo === "guerreiro") {
    ataque = "usou espada";
    } else if (this.tipo === "monge") {
    ataque = "usou artes marciais";
    } else if (this.tipo === "ninja") {
    ataque = "usou shuriken";
    } else {
    ataque = "usou um ataque desconhecido";
    }

    console.log(`o ${this.tipo} ${this.nome} atacou usando ${ataque}`);
}
}

const heroi1 = new Heroi("Merlin", 42, "mago");
heroi1.atacar();

const heroi2 = new Heroi("Braum", 35, "guerreiro");
heroi2.atacar();

const heroi3 = new Heroi("Lee", 25, "monge");
heroi3.atacar();

const heroi4 = new Heroi("Liu", 32, "ninja");
heroi4.atacar();