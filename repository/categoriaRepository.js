import conexao from "../config/conexao.js";

export async function cadastrar(categoria) {
    const sql = "INSERT INTO categoria (nome, descricao) VALUES (?,?,?)";
    const [resultado] = await conexao.execute(sql,[
        categoria.nome
        categoria.descricao
    ]);
    
    return resultado.insertId;
}

export async function listar() {
    const sql = "SELECT * FROM categoria";
    const [resultado] = await conexao.execute(sql);
    
    return resultado;
}

export async function buscarPorIndice(indice) {
    const sql = "SELECT * FROM produto WHERE indice_categoria = ?";
    const [resultado] = await conexao.execute(sql,[id]);
    
    return resultado[0];
}

export async function atualizar(indice, categoria) {
    const sql = "UPDATE produto SET nome = ?, descricao = ? WHERE indice_produto = ?";
    const [resultado] = await conexao.execute(sql,[
        categoria.nome
        categoria.descricao,
        indice
    ])
    
    return resultado.affectedRows;
}

export async function deletar(indice) {
    const sql = "DELETE FROM categoria WHERE indice_categoria = ?";
    const [resultado] = await conexao.execute(sql, [indice]);
    
    return resultado.affectedRows;
}