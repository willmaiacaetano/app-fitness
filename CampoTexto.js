import * as SQLite from 'expo-sqlite';

let db = null;

// Abrir banco
export async function abrirBanco() {

  if (db != null) {
    return db;
  }

  db = await SQLite.openDatabaseAsync('fitday.db');

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS produtos(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT,
      categoria TEXT,
      preco REAL,
      imagem TEXT
    );
  `);

  return db;
}

//CRUD inserir
export async function inserirProduto(
  nome,
  categoria,
  preco,
  imagem
){

    const banco = await abrirBanco();

    await banco.runAsync(

      `

      INSERT INTO produtos

      (nome,categoria,preco,imagem)

      VALUES(?,?,?,?)

      `,

      [

        nome,

        categoria,

        preco,

        imagem

      ]

    );

}

//listar

export async function listarProdutos(){

    const banco = await abrirBanco();

    return await banco.getAllAsync(

        `

        SELECT *

        FROM produtos

        ORDER BY nome;

        `

    );

}

//atualizar

export async function atualizarProduto(

id,

nome,

categoria,

preco,

imagem

){

const banco=await abrirBanco();

await banco.runAsync(

`

UPDATE produtos

SET

nome=?,

categoria=?,

preco=?,

imagem=?

WHERE id=?;

`,

[

nome,

categoria,

preco,

imagem,

id

]

);

}

//excluir

export async function excluirProduto(id){

const banco=await abrirBanco();

await banco.runAsync(

`

DELETE FROM produtos

WHERE id=?;

`,

[id]

);

}