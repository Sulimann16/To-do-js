const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

process.stdin.on('error', () => {})

let lista = [];

function boasVindas() {
    console.log("====================");
    console.log("  Minha Lista   ");
    console.log("====================");
}

function menu() {
    console.log("====================");
    console.log("1. Ver lista");
    console.log("2. Adicionar título");
    console.log("3. Marcar como assistido");
    console.log("4. Remover título");
    console.log("0. Sair");
    console.log("====================");

    interagir();
}

function interagir() {
    rl.question("Escolha uma opção: ", function (resposta) {
        console.clear();

        switch (parseInt(resposta)) {
            case 1:
                verLista();
                break;
            case 2:
                adicionarTitulo();
                break;
            case 3:
                marcarAssistido();
                break;
            case 4:
                removerTitulo();
                break;
            case 0:
                rl.close();
                break;
            default:
                menu();
                break;
        }
    });
}

function verLista() {
    console.log("| Lista para assistir");
    console.table(lista);
    menu();
}

function adicionarTitulo(titulo, tipo) {
    console.log("| ADICIONAR TÍTULO");

    if (titulo === undefined) {
        rl.question("Nome do título: ", function (resposta) {
            adicionarTitulo(resposta);
        });
        return;
    }

    if (tipo === undefined) {
        rl.question("Tipo (filme/série): ", function (resposta) {
            adicionarTitulo(titulo, resposta);
        });
        return;
    }

    lista.push({
        titulo: titulo,
        tipo: tipo,
        assistido: false,
    });

    console.log("Título adicionado!");
    menu();
}

function marcarAssistido(titulo) {
    console.log("| MARCAR COMO ASSISTIDO");

    if (titulo === undefined) {
        rl.question("Nome do título: ", function (resposta) {
            marcarAssistido(resposta);
        });
        return;
    }

    const index = lista.findIndex((item) => item.titulo === titulo);

    if (!lista[index]) {
        console.log("Título não encontrado.");
        menu();
        return;
    }

    lista[index].assistido = true;
    console.log("Marcado como assistido!");
    menu();
}

function removerTitulo(titulo) {
    console.log("| REMOVER TÍTULO");

    if (titulo === undefined) {
        rl.question("Nome do título: ", function (resposta) {
            removerTitulo(resposta);
        });
        return;
    }

    const index = lista.findIndex((item) => item.titulo === titulo);

    if (!lista[index]) {
        console.log("Título não encontrado.");
        menu();
        return;
    }

    lista.splice(index, 1);
    console.log("Título removido!");
    menu();
}

function principal() {
    console.clear();
    boasVindas();
    menu();
}

principal();