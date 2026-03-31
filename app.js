// const usuarios = [
//   {
//     id: 1,
//     nome: "João Silva",
//     email: "joao.silva@email.com",
//     idade: 28,
//     ativo: true
//   },
//   {
//     id: 2,
//     nome: "Maria Souza",
//     email: "maria.souza@email.com",
//     idade: 34,
//     ativo: false
//   },
//   {
//     id: 3,
//     nome: "Carlos Pereira",
//     email: "carlos.pereira@email.com",
//     idade: 22,
//     ativo: true
//   },
//   {
//     id: 4,
//     nome: "Ana Oliveira",
//     email: "ana.oliveira@email.com",
//     idade: 30,
//     ativo: true
//   }
// ];

// // Transforme o array ["1", "2", "3", "4"] em números inteiros usando map.
// //👉 Resultado esperado: [1, 2, 3, 4]

// const num = ["1", "2", "3", "4"]

// const alunos = [
//   { nome: "Lucas", nota: 7, tipoCota: "ampla concorrencia" },
//   { nome: "Carla", nota: 9, tipoCota: "escola publica" },
//   { nome: "Pedro", nota: 5, tipoCota: "baixa renda" },
//   { nome: "Ana", nota: 8, tipoCota: "ampla concorrencia" },
//   { nome: "Marcos", nota: 6, tipoCota: "escola publica" },
//   { nome: "Beatriz", nota: 10, tipoCota: "baixa renda" },
//   { nome: "Rafael", nota: 4, tipoCota: "ampla concorrencia" },
//   { nome: "Fernanda", nota: 7, tipoCota: "escola publica" },
//   { nome: "Gustavo", nota: 6, tipoCota: "baixa renda" },
//   { nome: "Julia", nota: 9, tipoCota: "ampla concorrencia" }
// ];

// Pode-se definir uma nova atribuição dentro do array 

// alunos.map((aluno) => {
//     if (aluno.tipoCota === "escola publica") {
//     aluno.nota = Number((aluno.nota * 1.05).toFixed(2))        
//     aluno.novaNota = aluno.nota;
//     console.log(aluno)
//     }
// })


// Push insere elementos no Array
// let usuario = {
//     nome: `Samuel`, 
//     nota: 8.5, 
//     tipoCota: `PDC`
// }
// alunos.push(usuario, `Teste`)
//console.log(alunos);

//Filter filtra elementos dentro de um array

// let elementoFiltrado = alunos.filter((aluno.filter) => {
//     aluno.tipoCota === "escola publica"
// }
// )
//console.log(elementoFiltrado);


//Find encontrar elemento
// let elementoEncontrado = alunos.find((aluno) => aluno.nome === "Pedro")
// console.log(elementoEncontrado);

//filter com objetos

// const produtos = [
//   { nome: "Notebook", preco: 3000 },
//   { nome: "Mouse", preco: 50 },
//   { nome: "Teclado", preco: 150 }
// ];

//Retorne apenas os produtos com preço maior que 100.
// produtos.map ((produto) => { 
//     produto.preco > 100 
//     console.log(produto.nome);    
// })

// let produtoMaior100 = produtos.filter((produto) => produto.preco > 100)
// console.log(produtoMaior100);


// //find com objetos
// const usuarios = [
//   { id: 1, nome: "Ana" },
//   { id: 2, nome: "Carlos" },
//   { id: 3, nome: "João" }
// ];

// // //👉 Encontre o usuário com id = 2.

// let usuarioid2 = usuarios.find((usuario) => usuario.id === 2)
// console.log(usuarioid2);

//filter com múltiplas condições
// const usuarios = [
//   { nome: "Ana", idade: 20, ativo: true },
//   { nome: "Carlos", idade: 17, ativo: true },
//   { nome: "João", idade: 25, ativo: false }
// ];

// //👉 Retorne apenas usuários maiores de 18 e ativos

// let usuario18Ativo = usuarios.filter ((usuario) => usuario.idade>18 && usuario.ativo === true)
// console.log(usuario18Ativo);

const produtos = [
  { nome: "Notebook", preco: 3000 },
  { nome: "Mouse", preco: 50 }
];

//👉 Crie um novo array com:

//{ nome: "Notebook",  preco: 3000, precoFormatado: "R$ 3000" }

produtos.map((produto) => {
    if (produto.nome === `Notebook`)
    produto.precoFotmatado = `R$ 3000`
    }) 
console.log(produtos);

const usuarios = [
  { id: 1, nome: "Ana" },
  { id: 2, nome: "Carlos" },
  { id: 3, nome: "João" }
];

//👉 Encontre o usuário com nome "João"

let userjoao = usuarios.find ((usuario)=> usuario.nome === `João`)
console.log(userjoao);

const carrinho = [
  { produto: "Camisa", preco: 50 }
];

//👉 Adicione mais 2 produtos ao carrinho
let brinquedo = {produto: `Calça`, preco: 40}
let brinquedo1 = {produto: `Meia`, preco: 30}
carrinho.push(brinquedo, brinquedo1)
console.log(carrinho);
