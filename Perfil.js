import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  FlatList,
  Alert
} from 'react-native';

import GLOBAL from '../styles/global';

import CampoTexto from '../components/CampoTexto';
import Botao from '../components/Botao';
import CardProduto from '../components/CardProduto';

import {
  inserirProduto,
  listarProdutos,
  excluirProduto
} from '../database/database';

export default function Produtos() {

  const [nome, setNome] = useState('');
  const [categoria, setCategoria] = useState('');
  const [preco, setPreco] = useState('');
  const [imagem, setImagem] = useState('');
  const [pesquisa, setPesquisa] = useState('');
  const [produtos, setProdutos] = useState([]);
  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => {
    carregarProdutos();
  }, []);
  
  async function carregarProdutos() {

    const lista = await listarProdutos();

    setProdutos(lista);

  }

 async function cadastrarProduto(){

    if(
        nome.trim()==='' ||
        categoria.trim()==='' ||
        preco.trim()===''
    ){

        Alert.alert(
            "Atenção",
            "Preencha todos os campos!"
        );

        return;

    }

    if(editandoId==null){

        await inserirProduto(

            nome,

            categoria,

            parseFloat(preco),

            imagem

        );

    }else{

        await atualizarProduto(

            editandoId,

            nome,

            categoria,

            parseFloat(preco),

            imagem

        );

        setEditandoId(null);

    }

    setNome('');
    setCategoria('');
    setPreco('');
    setImagem('');

    carregarProdutos();

}

  async function removerProduto(id) {

    Alert.alert(

      'Excluir',

      'Deseja remover este produto?',

      [

        {

          text: 'Cancelar',

          style: 'cancel'

        },

        {

          text: 'Excluir',

          onPress: async () => {

            await excluirProduto(id);

            carregarProdutos();

          }

        }

      ]

    );

  }

  const produtosFiltrados = produtos.filter(

    produto =>

      produto.nome

      .toLowerCase()

      .includes(

        pesquisa.toLowerCase()

      )

  );

  return (

    <View style={GLOBAL.container}>

      <Text style={GLOBAL.titulo}>

        👕 Produtos

      </Text>

      <CampoTexto

        placeholder="Pesquisar produto..."

        value={pesquisa}

        onChangeText={setPesquisa}

      />

      <CampoTexto

        placeholder="Nome do produto"

        value={nome}

        onChangeText={setNome}

      />

      <CampoTexto

        placeholder="Categoria"

        value={categoria}

        onChangeText={setCategoria}

      />

      <CampoTexto

        placeholder="Preço"

        keyboardType="numeric"

        value={preco}

        onChangeText={setPreco}

      />

      <CampoTexto

        placeholder="URL da imagem"

        value={imagem}

        onChangeText={setImagem}

      />

      <Botao

        titulo={

        editandoId==null

        ?

        "Cadastrar Produto"

        :

        "Salvar Alterações"

        }

        onPress={cadastrarProduto}

      />

      <FlatList

        data={produtosFiltrados}

        keyExtractor={(item) => item.id.toString()}

        renderItem={({ item }) => (

          <CardProduto

            produto={item}

            onEditar={()=>{

                setEditandoId(item.id);

                setNome(item.nome);

                setCategoria(item.categoria);

                setPreco(item.preco.toString());

                setImagem(item.imagem);

            }}

          />

        )}

      />

    </View>

  );

}