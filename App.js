/* ==========================================================
   CATÁLOGO SOMBRIO — Aplicativo (React Native + Expo)
   Tela única com o CRUD completo de fichas de RPG:
   cadastrar, listar, editar e excluir.
   ========================================================== */

import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

import {
  listarFichas,
  criarFicha,
  editarFicha,
  excluirFicha
} from "./src/api";

export default function App() {
  /* ----- ESTADOS -----
     useState guarda informações que mudam na tela.
     Quando o valor muda, o React redesenha o componente. */

  const [fichas, setFichas] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // Campos do formulário
  const [nome, setNome] = useState("");
  const [classe, setClasse] = useState("");
  const [raca, setRaca] = useState("");
  const [nivel, setNivel] = useState("");

  // Guarda o id da ficha sendo editada.
  // Quando é null, o formulário está em modo de criação.
  const [idEditando, setIdEditando] = useState(null);

  /* ----- CARREGAR AS FICHAS -----
     useEffect com [] roda uma vez, quando a tela abre. */

  useEffect(() => {
    carregarFichas();
  }, []);

  async function carregarFichas() {
    try {
      setCarregando(true);
      const dados = await listarFichas();
      setFichas(dados);
    } catch (erro) {
      Alert.alert("Erro", "Não foi possível carregar as fichas. O servidor está rodando?");
    } finally {
      setCarregando(false);
    }
  }

  /* ----- LIMPAR O FORMULÁRIO ----- */

  function limparFormulario() {
    setNome("");
    setClasse("");
    setRaca("");
    setNivel("");
    setIdEditando(null);
  }

  /* ----- SALVAR (cria ou edita, conforme o modo) ----- */

  async function salvar() {
    // Validação simples antes de enviar
    if (!nome || !classe || !raca || !nivel) {
      Alert.alert("Atenção", "Preencha todos os campos.");
      return;
    }

    const numeroNivel = Number(nivel);

    if (numeroNivel < 1 || numeroNivel > 20) {
      Alert.alert("Atenção", "O nível precisa estar entre 1 e 20.");
      return;
    }

    const ficha = {
      nome: nome,
      classe: classe,
      raca: raca,
      nivel: numeroNivel
    };

    try {
      if (idEditando) {
        await editarFicha(idEditando, ficha);
      } else {
        await criarFicha(ficha);
      }

      limparFormulario();
      carregarFichas();
    } catch (erro) {
      Alert.alert("Erro", erro.message);
    }
  }

  /* ----- PREPARAR A EDIÇÃO -----
     Joga os dados da ficha escolhida para dentro do formulário. */

  function comecarEdicao(ficha) {
    setNome(ficha.nome);
    setClasse(ficha.classe);
    setRaca(ficha.raca);
    setNivel(String(ficha.nivel));
    setIdEditando(ficha._id);
  }

  /* ----- EXCLUIR ----- */

  function confirmarExclusao(ficha) {
    Alert.alert(
      "Excluir ficha",
      `Tem certeza que deseja excluir ${ficha.nome}?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              await excluirFicha(ficha._id);

              // Se estava editando essa ficha, limpa o formulário
              if (idEditando === ficha._id) {
                limparFormulario();
              }

              carregarFichas();
            } catch (erro) {
              Alert.alert("Erro", erro.message);
            }
          }
        }
      ]
    );
  }

  /* ----- DESENHO DE CADA CARD DA LISTA ----- */

  function renderizarFicha({ item }) {
    return (
      <View style={estilos.card}>
        <Text style={estilos.cardNome}>{item.nome}</Text>
        <Text style={estilos.cardInfo}>Classe: {item.classe}</Text>
        <Text style={estilos.cardInfo}>Raça: {item.raca}</Text>
        <Text style={estilos.cardInfo}>Nível: {item.nivel}</Text>

        <View style={estilos.cardBotoes}>
          <TouchableOpacity
            style={[estilos.botaoPequeno, estilos.botaoEditar]}
            onPress={() => comecarEdicao(item)}
          >
            <Text style={estilos.textoBotaoEditar}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[estilos.botaoPequeno, estilos.botaoExcluir]}
            onPress={() => confirmarExclusao(item)}
          >
            <Text style={estilos.textoBotaoExcluir}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  /* ----- TELA ----- */

  return (
    <SafeAreaView style={estilos.tela}>
      <StatusBar barStyle="light-content" backgroundColor="#14121a" />

      <ScrollView contentContainerStyle={estilos.conteudo}>
        <Text style={estilos.titulo}>Catálogo Sombrio</Text>
        <Text style={estilos.subtitulo}>Organizador de fichas de RPG</Text>

        {/* FORMULÁRIO */}
        <View style={estilos.secao}>
          <Text style={estilos.tituloSecao}>
            {idEditando ? "Editar Ficha" : "Nova Ficha"}
          </Text>

          <Text style={estilos.rotulo}>Nome do Personagem</Text>
          <TextInput
            style={estilos.campo}
            value={nome}
            onChangeText={setNome}
            placeholder="Ex: Thorin"
            placeholderTextColor="#6b6683"
          />

          <Text style={estilos.rotulo}>Classe</Text>
          <TextInput
            style={estilos.campo}
            value={classe}
            onChangeText={setClasse}
            placeholder="Ex: Bárbaro"
            placeholderTextColor="#6b6683"
          />

          <Text style={estilos.rotulo}>Raça</Text>
          <TextInput
            style={estilos.campo}
            value={raca}
            onChangeText={setRaca}
            placeholder="Ex: Anão"
            placeholderTextColor="#6b6683"
          />

          <Text style={estilos.rotulo}>Nível (1 a 20)</Text>
          <TextInput
            style={estilos.campo}
            value={nivel}
            onChangeText={setNivel}
            placeholder="Ex: 5"
            placeholderTextColor="#6b6683"
            keyboardType="numeric"
          />

          <TouchableOpacity style={estilos.botao} onPress={salvar}>
            <Text style={estilos.textoBotao}>
              {idEditando ? "Salvar alterações" : "Criar ficha"}
            </Text>
          </TouchableOpacity>

          {/* O botão de cancelar só aparece durante a edição */}
          {idEditando && (
            <TouchableOpacity
              style={estilos.botaoCancelar}
              onPress={limparFormulario}
            >
              <Text style={estilos.textoBotaoCancelar}>Cancelar edição</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* LISTA */}
        <View style={estilos.secao}>
          <Text style={estilos.tituloSecao}>Minhas Fichas</Text>

          {carregando ? (
            <ActivityIndicator size="large" color="#c9a227" />
          ) : fichas.length === 0 ? (
            <Text style={estilos.avisoVazio}>
              Nenhuma ficha cadastrada ainda.
            </Text>
          ) : (
            <FlatList
              data={fichas}
              keyExtractor={(item) => item._id}
              renderItem={renderizarFicha}
              scrollEnabled={false}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ==========================================================
   ESTILOS
   No React Native os estilos ficam em um objeto JavaScript,
   não em um arquivo CSS separado.
   ========================================================== */

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#14121a"
  },
  conteudo: {
    padding: 20,
    paddingTop: 40
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#c9a227",
    textAlign: "center"
  },
  subtitulo: {
    fontSize: 14,
    color: "#a09cb5",
    textAlign: "center",
    marginBottom: 28
  },
  secao: {
    marginBottom: 30
  },
  tituloSecao: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#c9a227",
    marginBottom: 14,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#3a3450"
  },
  rotulo: {
    color: "#a09cb5",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 6
  },
  campo: {
    backgroundColor: "#1f1c29",
    color: "#e8e6ef",
    borderWidth: 1,
    borderColor: "#3a3450",
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    marginBottom: 16
  },
  botao: {
    backgroundColor: "#c9a227",
    padding: 14,
    borderRadius: 8,
    alignItems: "center"
  },
  textoBotao: {
    color: "#14121a",
    fontWeight: "bold",
    fontSize: 15
  },
  botaoCancelar: {
    padding: 12,
    alignItems: "center",
    marginTop: 8
  },
  textoBotaoCancelar: {
    color: "#a09cb5",
    fontSize: 14
  },
  card: {
    backgroundColor: "#1f1c29",
    borderWidth: 1,
    borderColor: "#3a3450",
    borderLeftWidth: 4,
    borderLeftColor: "#c9a227",
    borderRadius: 8,
    padding: 16,
    marginBottom: 12
  },
  cardNome: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#e8e6ef",
    marginBottom: 8
  },
  cardInfo: {
    fontSize: 14,
    color: "#a09cb5",
    marginBottom: 2
  },
  cardBotoes: {
    flexDirection: "row",
    gap: 8,
    marginTop: 14
  },
  botaoPequeno: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1
  },
  botaoEditar: {
    backgroundColor: "#282338",
    borderColor: "#3a3450"
  },
  textoBotaoEditar: {
    color: "#c9a227",
    fontWeight: "600",
    fontSize: 13
  },
  botaoExcluir: {
    backgroundColor: "transparent",
    borderColor: "#b0413e"
  },
  textoBotaoExcluir: {
    color: "#b0413e",
    fontWeight: "600",
    fontSize: 13
  },
  avisoVazio: {
    color: "#a09cb5",
    fontStyle: "italic",
    textAlign: "center",
    padding: 24,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#3a3450",
    borderRadius: 8
  }
});
