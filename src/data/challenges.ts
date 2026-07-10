import { Challenge, Module } from '../types';

export const MODULOS: Module[] = [
  { id: 1, ordem: 1, slug: 'mundo-1-ola', titulo: 'Mundo 1 · Olá, Python!', categoria: 'Básico', total_desafios: 4 },
  { id: 2, ordem: 2, slug: 'mundo-2-variaveis', titulo: 'Mundo 2 · Variáveis e Tipagem', categoria: 'Básico', total_desafios: 4 },
  { id: 3, ordem: 3, slug: 'mundo-3-matematica', titulo: 'Mundo 3 · Operações Matemáticas', categoria: 'Básico', total_desafios: 4 },
  { id: 4, ordem: 4, slug: 'mundo-4-strings', titulo: 'Mundo 4 · Manipulando Strings', categoria: 'Fundamentos', total_desafios: 4 },
  { id: 5, ordem: 5, slug: 'mundo-5-condicionais', titulo: 'Mundo 5 · Estruturas Condicionais', categoria: 'Fundamentos', total_desafios: 4 },
  { id: 6, ordem: 6, slug: 'mundo-6-listas', titulo: 'Mundo 6 · Listas e Coleções', categoria: 'Coleções', total_desafios: 4 },
  { id: 7, ordem: 7, slug: 'mundo-7-repeticao', titulo: 'Mundo 7 · Laços de Repetição', categoria: 'Controle de Fluxo', total_desafios: 4 },
  { id: 8, ordem: 8, slug: 'mundo-8-funcoes', titulo: 'Mundo 8 · Modularização com Funções', categoria: 'Avançado', total_desafios: 4 },
  { id: 9, ordem: 9, slug: 'mundo-9-dicionarios', titulo: 'Mundo 9 · Dicionários Chave-Valor', categoria: 'Coleções', total_desafios: 4 },
  { id: 10, ordem: 10, slug: 'mundo-10-comprehension', titulo: 'Mundo 10 · Sintaxe Pythônica', categoria: 'Avançado', total_desafios: 4 }
];

export const DESAFIOS: Challenge[] = [
  // --- MUNDO 1: OLÁ PYTHON ---
  {
    id: 1,
    modulo_id: 1,
    titulo: 'Seu Primeiro print()',
    descricao: 'No Python, a função principal para exibir mensagens ou dados no terminal é o "print()".\n\nComplete a lacuna do código para imprimir a frase exata "Olá, Python!" (com letras maiúsculas e acentuação correta).',
    codigo_inicial: 'print(___________)',
    regex_validacao: 'print\\s*\\(\\s*["\']Olá,\\s+Python!["\']\\s*\\)',
    xp_recompensa: 20,
    dica: 'Escreva a string "Olá, Python!" com aspas (simples ou duplas) preenchendo os underlines.',
    explicacao_erro: 'Verifique se você escreveu exatamente print("Olá, Python!") usando aspas e mantendo os parênteses fechados.',
    exemplo_codigo: 'print("Mensagem de teste")',
    saida_esperada: 'Olá, Python!'
  },
  {
    id: 2,
    modulo_id: 1,
    titulo: 'Comentando seu Código',
    descricao: 'Comentários são anotações no código que o Python ignora durante a execução. Eles servem para documentar suas ideias!\n\nEm Python, iniciamos comentários de linha única com o caractere hashtag (#).\n\nSubstitua os underlines na primeira linha para criar um comentário dizendo "Meu primeiro comentário".',
    codigo_inicial: '___ Meu primeiro comentário\nprint("Python é incrível")',
    regex_validacao: '#\\s*Meu\\s+primeiro\\s+comentário\\nprint\\s*\\(\\s*["\']Python\\s+é\\s+incrível["\']\\s*\\)',
    xp_recompensa: 20,
    dica: 'O símbolo de comentário no Python é o sustenido/hashtag (#).',
    explicacao_erro: 'Substitua ___ por # e garanta que o restante do código print("Python é incrível") não foi alterado.',
    exemplo_codigo: '# Isto é um comentário que o interpretador ignora\nprint("Executa normalmente")',
    saida_esperada: 'Python é incrível'
  },
  {
    id: 20,
    modulo_id: 1,
    titulo: 'Lendo Entrada do Usuário (input)',
    descricao: 'Para capturar textos digitados diretamente pelo usuário no terminal, utilizamos a função nativa "input()".\n\nComplete a lacuna do código para capturar o valor digitado sob a mensagem "Qual seu nome? ".',
    codigo_inicial: 'nome = ___________("Qual seu nome? ")\nprint(f"Olá, {nome}!")',
    regex_validacao: 'nome\\s*=\\s*input\\s*\\(\\s*["\']Qual\\s+seu\\s+nome\\?\\s*["\']\\s*\\)',
    xp_recompensa: 20,
    dica: 'A função integrada para entrada de dados em Python é a "input()".',
    explicacao_erro: 'Substitua os underlines por "input" para ler a entrada corretamente.',
    exemplo_codigo: 'cidade = input("Onde você mora? ")',
    saida_esperada: 'Olá, Guido!'
  },
  {
    id: 21,
    modulo_id: 1,
    titulo: 'Quebra de Linha em Textos',
    descricao: 'Para quebrar linhas dentro de um único texto no Python, usamos o caractere de escape especial "\\n" (barra invertida seguida de n).\n\nComplete a string para que ela exiba "Linha 1" e "Linha 2" em duas linhas consecutivas.',
    codigo_inicial: 'mensagem = "Linha 1_____Linha 2"\nprint(mensagem)',
    regex_validacao: 'mensagem\\s*=\\s*["\']Linha\\s+1\\\\nLinha\\s+2["\']',
    xp_recompensa: 20,
    dica: 'Insira a sequência "\\n" (sem espaços adicionais) na lacuna entre os textos.',
    explicacao_erro: 'Preencha a lacuna com \\n de modo a formar a string "Linha 1\\nLinha 2".',
    exemplo_codigo: 'print("Primeira\\nSegunda") # Imprime em duas linhas',
    saida_esperada: 'Linha 1\nLinha 2'
  },

  // --- MUNDO 2: VARIÁVEIS E TIPAGEM ---
  {
    id: 3,
    modulo_id: 2,
    titulo: 'Declarando Variáveis',
    descricao: 'Python possui tipagem dinâmica, o que significa que você não precisa especificar o tipo da variável ao declará-la! Basta atribuir um valor usando o sinal de igual (=).\n\nDeclare uma variável chamada "nome" e atribua a ela o valor textual "Guido".',
    codigo_inicial: '# Crie a variável abaixo\n___________ = "Guido"\nprint(f"Criador do Python: {nome}")',
    regex_validacao: 'nome\\s*=\\s*["\']Guido["\']',
    xp_recompensa: 20,
    dica: 'Substitua os underlines escrevendo o nome da variável "nome", sem aspas.',
    explicacao_erro: 'Certifique-se de escrever: nome = "Guido" na linha indicada.',
    exemplo_codigo: 'idade = 30\nlinguagem = "Python"',
    saida_esperada: 'Criador do Python: Guido'
  },
  {
    id: 4,
    modulo_id: 2,
    titulo: 'Convertendo Tipos (Casting)',
    descricao: 'Às vezes recebemos dados como texto (string) e precisamos tratá-los como números inteiros. Usamos funções de conversão para isso!\n\nUse a função nativa do Python para converter a variável "idade_texto" em um número inteiro e guarde o resultado em "idade".',
    codigo_inicial: 'idade_texto = "30"\n# Faça a conversão abaixo\nidade = ___________(idade_texto)\nprint(f"Idade numérica: {idade}")',
    regex_validacao: 'idade\\s*=\\s*int\\s*\\(\\s*idade_texto\\s*\\)',
    xp_recompensa: 25,
    dica: 'A função para converter valores para o tipo inteiro em Python é a "int()".',
    explicacao_erro: 'Preencha a lacuna com a palavra "int" para chamar a função int(idade_texto).',
    exemplo_codigo: 'numero_texto = "10"\nnumero = int(numero_texto)\nprint(numero + 5) # Imprime 15',
    saida_esperada: 'Idade numérica: 30'
  },
  {
    id: 22,
    modulo_id: 2,
    titulo: 'O Tipo Booleano (bool)',
    descricao: 'O tipo booleano em Python aceita somente dois valores possíveis: "True" (Verdadeiro) e "False" (Falso).\n\nLembre-se de que a primeira letra deve ser sempre MAIÚSCULA em Python! Declare a variável "ativo" com o valor True.',
    codigo_inicial: '# Defina como Verdadeiro\nativo = _________\nprint(f"Status: {ativo}")',
    regex_validacao: 'ativo\\s*=\\s*True',
    xp_recompensa: 20,
    dica: 'A palavra-chave correta é "True" (com T maiúsculo e sem aspas).',
    explicacao_erro: 'Preencha a lacuna exatamente com True.',
    exemplo_codigo: 'sol_brilhando = True\nchovendo = False',
    saida_esperada: 'Status: True'
  },
  {
    id: 23,
    modulo_id: 2,
    titulo: 'Descobrindo o Tipo com type()',
    descricao: 'Em Python, podemos verificar o tipo de dado armazenado em qualquer variável a qualquer momento usando a função nativa "type()".\n\nComplete o código para verificar e armazenar o tipo da variável "preco".',
    codigo_inicial: 'preco = 19.99\n# Descubra o tipo da variável preco\ntipo_preco = _________(preco)\nprint(tipo_preco)',
    regex_validacao: 'tipo_preco\\s*=\\s*type\\s*\\(\\s*preco\\s*\\)',
    xp_recompensa: 25,
    dica: 'A função responsável por obter o tipo de um dado é "type()".',
    explicacao_erro: 'Escreva "type" para chamar a função type(preco).',
    exemplo_codigo: 'print(type("texto")) # Saída: <class \'str\'>',
    saida_esperada: "<class 'float'>"
  },

  // --- MUNDO 3: OPERAÇÕES MATEMÁTICAS ---
  {
    id: 5,
    modulo_id: 3,
    titulo: 'Ordem das Operações',
    descricao: 'Os operadores matemáticos no Python seguem a precedência matemática tradicional: multiplicação e divisão antes de soma e subtração. Para alterar essa prioridade, usamos parênteses.\n\nComplete o código para calcular a média aritmética entre "nota1" e "nota2", garantindo que a soma ocorra antes de dividir por 2.',
    codigo_inicial: 'nota1 = 8.5\nnota2 = 9.5\n# Calcule a média abaixo\nmedia = ____________________\nprint(f"Média do aluno: {media}")',
    regex_validacao: 'media\\s*=\\s*\\(\\s*nota1\\s*\\+\\s*nota2\\s*\\)\\s*/\\s*2',
    xp_recompensa: 20,
    dica: 'Escreva a expression colocando a soma de nota1 e nota2 entre parênteses, seguida do operador de divisão / e do número 2.',
    explicacao_erro: 'Escreva exatamente: media = (nota1 + nota2) / 2',
    exemplo_codigo: 'resultado = (10 + 5) * 2 # resultado é 30, e não 20',
    saida_esperada: 'Média do aluno: 9.0'
  },
  {
    id: 6,
    modulo_id: 3,
    titulo: 'Resto da Divisão (Módulo)',
    descricao: 'O operador módulo (%) calcula o resto de uma divisão entre dois inteiros. É extremamente útil para descobrir se um número é par ou ímpar, ou para cálculos de múltiplos.\n\nSubstitua a lacuna pelo operador correto para descobrir o resto da divisão de 17 por 5.',
    codigo_inicial: '# Descubra o resto da divisão\nresto = 17 ___ 5\nprint(f"Resto calculado: {resto}")',
    regex_validacao: 'resto\\s*=\\s*17\\s*%\\s*5',
    xp_recompensa: 20,
    dica: 'O operador de resto de divisão é o caractere de porcentagem "%".',
    explicacao_erro: 'Preencha a lacuna apenas com o caractere % para formar "17 % 5".',
    exemplo_codigo: 'sobra = 10 % 3 # sobra é 1',
    saida_esperada: 'Resto calculado: 2'
  },
  {
    id: 24,
    modulo_id: 3,
    titulo: 'Divisão Inteira (//)',
    descricao: 'Para obter apenas o quociente inteiro de uma divisão (descartando toda a parte decimal sem arredondamento), utilizamos o operador de divisão inteira "//".\n\nSubstitua a lacuna pelo operador correto para dividir 11 por 3 obtendo o valor inteiro 3.',
    codigo_inicial: 'resultado = 11 ___ 3\nprint(f"Quociente inteiro: {resultado}")',
    regex_validacao: 'resultado\\s*=\\s*11\\s*//\\s*3',
    xp_recompensa: 20,
    dica: 'O operador de divisão inteira é representado por duas barras juntas: "//".',
    explicacao_erro: 'Substitua ___ por // para obter apenas a parte inteira do resultado.',
    exemplo_codigo: 'inteiro = 7 // 2 # inteiro é 3',
    saida_esperada: 'Quociente inteiro: 3'
  },
  {
    id: 25,
    modulo_id: 3,
    titulo: 'Potenciação / Exponenciação (**)',
    descricao: 'Em Python, o cálculo de potência (exponenciação) é feito de forma nativa e extremamente elegante usando o operador de dois asteriscos "**".\n\nComplete a lacuna para calcular 2 elevado ao cubo (2 elevado a 3).',
    codigo_inicial: 'cubo = 2 ___ 3\nprint(f"Cubo de 2: {cubo}")',
    regex_validacao: 'cubo\\s*=\\s*2\\s*\\*\\*\\s*3',
    xp_recompensa: 20,
    dica: 'O operador aritmético de potenciação é o "**" (dois asteriscos juntos).',
    explicacao_erro: 'Substitua a lacuna por ** para efetuar a potenciação corretamente.',
    exemplo_codigo: 'cinco_ao_quadrado = 5 ** 2 # resulta em 25',
    saida_esperada: 'Cubo de 2: 8'
  },

  // --- MUNDO 4: MANIPULANDO STRINGS ---
  {
    id: 7,
    modulo_id: 4,
    titulo: 'Formatação Elegante (f-strings)',
    descricao: 'A forma mais legível e moderna de inserir variáveis dentro de strings em Python é o recurso chamado "f-strings". Basta colocar um "f" antes das aspas e inserir as variáveis dentro de chaves {}.\n\nComplete a f-string para exibir "Nome: Guido, Idade: 65" utilizando as variáveis declaradas.',
    codigo_inicial: 'nome = "Guido"\nidade = 65\n# Complete a f-string\nmensagem = f"____________________"\nprint(mensagem)',
    regex_validacao: 'mensagem\\s*=\\s*f["\']Nome:\\s*\\{\\s*nome\\s*\\},\\s*Idade:\\s*\\{\\s*idade\\s*\\}["\']',
    xp_recompensa: 20,
    dica: 'Insira o texto fixo e coloque {nome} e {idade} nos locais corretos dentro das aspas.',
    explicacao_erro: 'Garanta que a string fique assim: f"Nome: {nome}, Idade: {idade}"',
    exemplo_codigo: 'usuario = "Ana"\nprint(f"Bem-vinda, {usuario}!")',
    saida_esperada: 'Nome: Guido, Idade: 65'
  },
  {
    id: 8,
    modulo_id: 4,
    titulo: 'Transformando Strings',
    descricao: 'As strings em Python são objetos e possuem métodos úteis prontos para serem usados. O método ".upper()" transforma todas as letras em maiúsculas.\n\nInvoque o método ".upper()" no objeto "linguagem" para armazenar a versão em letras garrafais.',
    codigo_inicial: 'linguagem = "python"\n# Transforme para maiúsculo abaixo\nlinguagem_maiuscula = linguagem.___________()\nprint(linguagem_maiuscula)',
    regex_validacao: 'linguagem_maiuscula\\s*=\\s*linguagem\\s*\\.\\s*upper\\s*\\(\\s*\\)',
    xp_recompensa: 20,
    dica: 'Preencha os underlines chamando o método "upper", sem esquecer de abrir e fechar os parênteses ().',
    explicacao_erro: 'A lacuna deve conter apenas a palavra "upper" para formar "linguagem.upper()".',
    exemplo_codigo: 'txt = "olá"\nprint(txt.upper()) # Imprime "OLÁ"',
    saida_esperada: 'PYTHON'
  },
  {
    id: 26,
    modulo_id: 4,
    titulo: 'Tamanho da String (len)',
    descricao: 'Para calcular o comprimento de qualquer string (quantidade total de caracteres, incluindo espaços e pontuação), usamos a função integrada "len()".\n\nComplete o código para verificar o tamanho da variável "senha".',
    codigo_inicial: 'senha = "segredo123"\n# Obtenha a contagem de caracteres da senha\ntamanho = _________(senha)\nprint(f"Tamanho: {tamanho}")',
    regex_validacao: 'tamanho\\s*=\\s*len\\s*\\(\\s*senha\\s*\\)',
    xp_recompensa: 20,
    dica: 'A função nativa correta para medir o tamanho de coleções e textos é a "len()".',
    explicacao_erro: 'Preencha a lacuna com "len" para mensurar o comprimento da string.',
    exemplo_codigo: 'letras = len("Python") # letras é 6',
    saida_esperada: 'Tamanho: 10'
  },
  {
    id: 27,
    modulo_id: 4,
    titulo: 'Substituindo Caracteres (replace)',
    descricao: 'O método ".replace(antigo, novo)" de uma string gera um novo texto onde todas as ocorrências do trecho "antigo" são substituídas pelo "novo".\n\nSubstitua os traços de separação da variável "telefone" por espaços vazios ("").',
    codigo_inicial: 'telefone = "999-888-777"\n# Remova os hifens do telefone\ntelefone_limpo = telefone._________("-", "")\nprint(telefone_limpo)',
    regex_validacao: 'telefone_limpo\\s*=\\s*telefone\\s*\\.\\s*replace\\s*\\(\\s*["\']-["\']\\s*,\\s*["\']["\']\\s*\\)',
    xp_recompensa: 20,
    dica: 'Chame o método ".replace()" passando o traço "-" e o texto vazio "" como argumentos.',
    explicacao_erro: 'Preencha a lacuna com a palavra "replace" para formatar o número.',
    exemplo_codigo: 'novo_txt = "A-B-C".replace("-", " ") # "A B C"',
    saida_esperada: '999888777'
  },

  // --- MUNDO 5: ESTRUTURAS CONDICIONAIS ---
  {
    id: 9,
    modulo_id: 5,
    titulo: 'Tomada de Decisão (if)',
    descricao: 'Em Python, o controle de decisão é feito com a palavra "if". Diferente de outras linguagens, não usamos parênteses obrigatórios e delimitamos os blocos de código usando ESPAÇOS de indentação.\n\nEscreva a expressão lógica para verificar se "idade" é maior ou igual a 18.',
    codigo_inicial: 'idade = 20\n# Escreva a condição do if abaixo\nif ____________:\n    print("Acesso permitido")',
    regex_validacao: 'if\\s+idade\\s*>=\\s*18\\s*:',
    xp_recompensa: 25,
    dica: 'Use o operador de maior ou igual ">= 18" e lembre-se que o "if" em Python termina com o caractere dois-pontos (:).',
    explicacao_erro: 'O espaço deve ser preenchido com: "idade >= 18" de modo que a linha inteira fique: if idade >= 18:',
    exemplo_codigo: 'temperatura = 35\nif temperatura > 30:\n    print("Está quente!")',
    saida_esperada: 'Acesso permitido'
  },
  {
    id: 10,
    modulo_id: 5,
    titulo: 'Múltiplas Escolhas (elif / else)',
    descricao: 'Para encadear condições adicionais, usamos a palavra-chave "elif" (abreviação de else-if). Para o caso padrão final, usamos o "else".\n\nComplete as lacunas para criar uma estrutura condicional válida com base na nota.',
    codigo_inicial: 'nota = 6.0\nif nota >= 7.0:\n    print("Aprovado")\n____ nota >= 5.0:\n    print("Recuperação")\n____:\n    print("Reprovado")',
    regex_validacao: 'if\\s+nota\\s*>=\\s*7\\.0:\\s*\\n\\s*print\\s*\\(\\s*["\']Aprovado["\']\\s*\\)\\s*\\n\\s*elif\\s+nota\\s*>=\\s*5\\.0:\\s*\\n\\s*print\\s*\\(\\s*["\']Recuperação["\']\\s*\\)\\s*\\n\\s*else\\s*:',
    xp_recompensa: 25,
    dica: 'A primeira lacuna deve ser preenchida com "elif", e a segunda com "else:". Não esqueça que o else precisa de dois-pontos.',
    explicacao_erro: 'Preencha a primeira lacuna com "elif" e a segunda com "else" (lembre-se do caractere ":" no final do else).',
    exemplo_codigo: 'sinal = "amarelo"\nif sinal == "verde":\n    print("Siga")\nelif sinal == "amarelo":\n    print("Atenção")\nelse:\n    print("Pare")',
    saida_esperada: 'Recuperação'
  },
  {
    id: 28,
    modulo_id: 5,
    titulo: 'Operador Lógico AND',
    descricao: 'Para conjugar duas ou mais condições (exigindo que todas sejam verdadeiras simultaneamente), utilizamos o operador lógico textual "and".\n\nComplete a expressão lógica para verificar se o usuário é válido E se a senha é válida.',
    codigo_inicial: 'usuario_valido = True\nsenha_valida = True\n# Cheque se ambas as condições são verdadeiras\nif usuario_valido _____ senha_valida:\n    print("Acesso autorizado")',
    regex_validacao: 'if\\s+usuario_valido\\s+and\\s+senha_valida\\s*:',
    xp_recompensa: 20,
    dica: 'Use o operador escrito em letras minúsculas "and" no espaço demarcado.',
    explicacao_erro: 'Substitua os underlines por "and" (em minúsculo).',
    exemplo_codigo: 'if chovendo and ventando:\n    print("Fique em casa")',
    saida_esperada: 'Acesso autorizado'
  },
  {
    id: 29,
    modulo_id: 5,
    titulo: 'Operador de Pertencimento (in)',
    descricao: 'O operador "in" verifica de forma extremamente limpa e legível se um caractere ou termo está contido dentro de um texto (ou item dentro de uma lista).\n\nComplete a condição para verificar se o caractere "@" está presente na variável "email".',
    codigo_inicial: 'email = "suporte@python.org"\n# Cheque se o caractere @ pertence à string email\nif "@" ____ email:\n    print("E-mail válido")',
    regex_validacao: 'if\\s+["\']@["\']\\s+in\\s+email\\s*:',
    xp_recompensa: 20,
    dica: 'A palavra-chave de pertencimento em Python é "in".',
    explicacao_erro: 'Preencha a lacuna com a palavra-chave "in" para concluir a validação.',
    exemplo_codigo: 'if "Py" in "Python":\n    print("Subtexto encontrado!")',
    saida_esperada: 'E-mail válido'
  },

  // --- MUNDO 6: LISTAS E COLEÇÕES ---
  {
    id: 11,
    modulo_id: 6,
    titulo: 'Alimentando Listas',
    descricao: 'Listas são as estruturas de coleções mais populares do Python. Elas podem ser modificadas dinamicamente.\n\nUse o método correto de listas para adicionar o elemento "Python" no final da lista "tecnologias".',
    codigo_inicial: 'tecnologias = ["HTML", "CSS", "JS"]\n# Adicione o elemento abaixo\ntecnologias.___________("Python")\nprint(tecnologias)',
    regex_validacao: 'tecnologias\\s*\\.\\s*append\\s*\\(\\s*["\']Python["\']\\s*\\)',
    xp_recompensa: 20,
    dica: 'O método usado para adicionar novos itens ao fim de uma lista é o ".append()".',
    explicacao_erro: 'Substitua os underlines com a palavra "append" para formar tecnologias.append("Python").',
    exemplo_codigo: 'nomes = ["Ana"]\nnomes.append("Carlos")\nprint(nomes) # ["Ana", "Carlos"]',
    saida_esperada: "['HTML', 'CSS', 'JS', 'Python']"
  },
  {
    id: 12,
    modulo_id: 6,
    titulo: 'Indices do Vetor',
    descricao: 'Acessamos elementos individuais de uma lista passando seu índice numérico entre colchetes []. Os índices em Python começam rigorosamente em 0 para o primeiro elemento.\n\nComplete o código para extrair o segundo elemento ("Banana") da lista de frutas.',
    codigo_inicial: 'frutas = ["Maçã", "Banana", "Morango"]\n# Extraia a segunda fruta\nsegunda_fruta = frutas[___]\nprint(segunda_fruta)',
    regex_validacao: 'segunda_fruta\\s*=\\s*frutas\\s*\\[\\s*1\\s*\\]',
    xp_recompensa: 20,
    dica: 'Se "Maçã" está na posição 0, "Banana" está na posição...',
    explicacao_erro: 'Substitua ___ com o número do índice correto (1).',
    exemplo_codigo: 'itens = ["Caneta", "Lápis"]\nprimeiro = itens[0]\nsegundo = itens[1]',
    saida_esperada: 'Banana'
  },
  {
    id: 30,
    modulo_id: 6,
    titulo: 'Fatiamento de Listas (Slicing)',
    descricao: 'O fatiamento (slicing) permite obter partes de uma lista utilizando a sintaxe "[inicio:fim]". Lembre-se que o índice final é exclusivo (não é incluído na fatia).\n\nObtenha os 3 primeiros elementos da lista "numeros" (índices 0, 1 e 2).',
    codigo_inicial: 'numeros = [10, 20, 30, 40, 50]\n# Pegue os três primeiros elementos\nfatia = numeros[___3]\nprint(fatia)',
    regex_validacao: 'fatia\\s*=\\s*numeros\\s*\\[\\s*:\\s*3\\s*\\]',
    xp_recompensa: 20,
    dica: 'Para fatiar do início até um ponto final, basta deixar vazio antes dos dois-pontos: "[:3]".',
    explicacao_erro: 'Preencha a lacuna apenas com o caractere dois-pontos ":" para estruturar numeros[:3].',
    exemplo_codigo: 'itens = ["A", "B", "C"]\nprimeiros_dois = itens[:2] # ["A", "B"]',
    saida_esperada: '[10, 20, 30]'
  },
  {
    id: 31,
    modulo_id: 6,
    titulo: 'Removendo Itens da Lista',
    descricao: 'Para excluir um item de uma lista especificando o seu próprio valor (em vez de usar sua posição), utilizamos o método ".remove()".\n\nRemova a palavra "Spam" da lista "mensagens".',
    codigo_inicial: 'mensagens = ["Olá", "Spam", "Tudo bem?"]\n# Remova a mensagem de Spam\nmensagens._________(___________)\nprint(mensagens)',
    regex_validacao: 'mensagens\\s*\\.\\s*remove\\s*\\(\\s*["\']Spam["\']\\s*\\)',
    xp_recompensa: 20,
    dica: 'Chame o método "remove" passando a string "Spam" como parâmetro.',
    explicacao_erro: 'Substitua a primeira lacuna com "remove" e a segunda com "Spam" entre aspas.',
    exemplo_codigo: 'frutas = ["Maçã", "Uva"]\nfrutas.remove("Uva") # ["Maçã"]',
    saida_esperada: "['Olá', 'Tudo bem?']"
  },

  // --- MUNDO 7: LAÇOS DE REPETIÇÃO ---
  {
    id: 13,
    modulo_id: 7,
    titulo: 'Laço Controlado por Contador',
    descricao: 'Para repetir instruções uma quantidade conhecida de vezes, o laço "for" é combinado com a função nativa "range()".\n\nComplete o laço para repetir o bloco de código exatamente 5 vezes (de 0 a 4).',
    codigo_inicial: '# Repita 5 vezes\nfor i in ___________(5):\n    print(f"Contagem: {i}")',
    regex_validacao: 'for\\s+i\\s+in\\s+range\\s*\\(\\s*5\\s*\\)\\s*:',
    xp_recompensa: 20,
    dica: 'A função que gera uma sequência numérica do zero até o limite anterior ao número passado é a "range()".',
    explicacao_erro: 'Preencha a lacuna com a palavra "range" para formar range(5).',
    exemplo_codigo: 'for x in range(3):\n    print(x) # Imprime 0, depois 1, depois 2',
    saida_esperada: 'Contagem: 0\nContagem: 1\nContagem: 2\nContagem: 3\nContagem: 4'
  },
  {
    id: 14,
    modulo_id: 7,
    titulo: 'Condição de Repetição (while)',
    descricao: 'O laço "while" executa repetidamente um bloco de código enquanto uma determinada condição for verdadeira.\n\nComplete a expressão lógica do laço para rodar enquanto o "contador" for menor ou igual a 3.',
    codigo_inicial: 'contador = 1\n# Escreva a condição do while abaixo\nwhile ____________:\n    print(f"Passo: {contador}")\n    contador += 1',
    regex_validacao: 'while\\s+contador\\s*<=\\s*3\\s*:',
    xp_recompensa: 25,
    dica: 'Use o operador menor ou igual "<=" comparando com o número 3, sem esquecer de manter o caractere dois-pontos (:) ao final.',
    explicacao_erro: 'Escreva exatamente: contador <= 3 no local indicado.',
    exemplo_codigo: 'num = 5\nwhile num > 0:\n    print(num)\n    num -= 1',
    saida_esperada: 'Passo: 1\nPasso: 2\nPasso: 3'
  },
  {
    id: 32,
    modulo_id: 7,
    titulo: 'Iterando em Listas Diretamente',
    descricao: 'Diferente de linguagens que exigem percorrer coleções com índices, em Python o laço "for" lê e descompacta os itens de uma lista diretamente, um a um.\n\nComplete o laço para iterar diretamente sobre cada elemento da lista "cores".',
    codigo_inicial: 'cores = ["Azul", "Verde", "Amarelo"]\n# Faça a leitura direta dos itens de cores\nfor cor __ ________:\n    print(f"Cor: {cor}")',
    regex_validacao: 'for\\s+cor\\s+in\\s+cores\\s*:',
    xp_recompensa: 20,
    dica: 'A estrutura clássica é "for cor in cores:". Preencha a primeira lacuna com "in" e a segunda com "cores".',
    explicacao_erro: 'Substitua as lacunas para formar "cor in cores".',
    exemplo_codigo: 'for nome in ["Ana", "Bia"]:\n    print(nome)',
    saida_esperada: 'Cor: Azul\nCor: Verde\nCor: Amarelo'
  },
  {
    id: 33,
    modulo_id: 7,
    titulo: 'Interrompendo Laços (break)',
    descricao: 'A instrução "break" permite interromper e abandonar um laço de repetição de forma imediata, mesmo que a condição principal ainda seja verdadeira.\n\nComplete o loop para sair imediatamente assim que "c" for idêntico a 3.',
    codigo_inicial: 'c = 1\nwhile True:\n    if c == 3:\n        _________\n    print(c)\n    c += 1\nprint("Loop finalizado")',
    regex_validacao: 'if\\s+c\\s*==\\s*3\\s*:\\s*\\n\\s*break',
    xp_recompensa: 25,
    dica: 'A palavra-chave de parada forçada é a palavra minúscula "break".',
    explicacao_erro: 'Preencha a lacuna com a instrução break.',
    exemplo_codigo: 'while True:\n    break # Termina imediatamente',
    saida_esperada: '1\n2\nLoop finalizado'
  },

  // --- MUNDO 8: MODULARIZAÇÃO COM FUNÇÕES ---
  {
    id: 15,
    modulo_id: 8,
    titulo: 'Criando suas Funções',
    descricao: 'Funções são blocos de código nomeados e reutilizáveis. No Python, declaramos funções com a palavra-chave "def" seguida de parênteses e dois-pontos.\n\nSubstitua os underlines para declarar corretamente a função "saudar".',
    codigo_inicial: '# Declare a função saudar\n___ saudar():\n    print("Olá, Desenvolvedor!")\n\nsaudar()',
    regex_validacao: 'def\\s+saudar\\s*\\(\\s*\\)\\s*:\\s*\\n\\s+print\\s*\\(\\s*["\']Olá,\\s+Desenvolvedor!["\']\\s*\\)',
    xp_recompensa: 25,
    dica: 'A palavra-chave de declaração de subprogramas e funções é "def" (abreviação de define).',
    explicacao_erro: 'A lacuna deve ser substituída pela palavra "def" em letras minúsculas.',
    exemplo_codigo: 'def minha_funcao():\n    print("Função chamada")',
    saida_esperada: 'Olá, Desenvolvedor!'
  },
  {
    id: 16,
    modulo_id: 8,
    titulo: 'Retornando Dados',
    descricao: 'Funções podem processar dados e retornar uma resposta usando a palavra-chave "return". Isso encerra a execução da função e envia o resultado de volta.\n\nComplete a função para retornar a variável "resultado".',
    codigo_inicial: 'def multiplicar(a, b):\n    resultado = a * b\n    # Retorne o resultado abaixo\n    ___________ resultado\n\ntotal = multiplicar(4, 5)\nprint(f"Resultado final: {total}")',
    regex_validacao: 'return\\s+resultado',
    xp_recompensa: 25,
    dica: 'Utilize a palavra reservada "return" para devolver valores calculados na função.',
    explicacao_erro: 'Preencha a lacuna escrevendo "return" em letras minúsculas.',
    exemplo_codigo: 'def soma(x, y):\n    return x + y',
    saida_esperada: 'Resultado final: 20'
  },
  {
    id: 34,
    modulo_id: 8,
    titulo: 'Parâmetros Padrão',
    descricao: 'Podemos definir um valor padrão para os argumentos de uma função. Se nenhum valor for enviado para o parâmetro ao chamá-la, o Python usará o valor padrão.\n\nComplete o código para que o parâmetro "mensagem" tenha como padrão o texto "Olá".',
    codigo_inicial: 'def alertar(usuario, mensagem=___________):\n    print(f"{mensagem}, {usuario}!")\n\nalertar("Guido")',
    regex_validacao: 'def\\s+alertar\\s*\\(\\s*usuario\\s*,\\s*mensagem\\s*=\\s*["\']Olá["\']\\s*\\)\\s*:',
    xp_recompensa: 25,
    dica: 'Insira o valor padrão "Olá" (com aspas) diretamente após o operador de igual.',
    explicacao_erro: 'Preencha a lacuna com "Olá" (com aspas simples ou duplas).',
    exemplo_codigo: 'def contar(limite=10):\n    print(limite)',
    saida_esperada: 'Olá, Guido!'
  },
  {
    id: 35,
    modulo_id: 8,
    titulo: 'Parâmetros Variáveis (*args)',
    descricao: 'Se você deseja criar uma função que aceite uma quantidade desconhecida e dinâmica de parâmetros posicionais, deve preceder o parâmetro com um único asterisco (*).\n\nComplete a declaração para que a função receba múltiplos argumentos no parâmetro "numeros".',
    codigo_inicial: 'def somar_todos(____numeros):\n    return sum(numeros)\n\nprint(f"Soma total: {somar_todos(1, 2, 3, 4)}")',
    regex_validacao: 'def\\s+somar_todos\\s*\\(\\s*\\*numeros\\s*\\)\\s*:',
    xp_recompensa: 25,
    dica: 'Insira o caractere asterisco "*" antes da palavra numeros para torná-lo empacotador.',
    explicacao_erro: 'A lacuna deve conter apenas o caractere asterisco *.',
    exemplo_codigo: 'def exibir(*valores):\n    print(valores) # valores será uma tupla',
    saida_esperada: 'Soma total: 10'
  },

  // --- MUNDO 9: DICIONÁRIOS CHAVE-VALOR ---
  {
    id: 17,
    modulo_id: 9,
    titulo: 'Sua Chave Mestra (Dicionários)',
    descricao: 'Dicionários em Python armazenam relações de chave-valor. Em vez de usar índices numéricos, você acessa os valores diretamente passando a string da chave entre colchetes.\n\nExtraia o nome do curso ("Python Interativo") do dicionário "aluno" fornecendo a chave "curso".',
    codigo_inicial: 'aluno = {"nome": "Maria", "curso": "Python Interativo"}\n# Acesse a chave curso\ncurso_escolhido = aluno[___________]\nprint(f"Curso selecionado: {curso_escolhido}")',
    regex_validacao: 'curso_escolhido\\s*=\\s*aluno\\s*\\[\\s*["\']curso["\']\\s*\\]',
    xp_recompensa: 25,
    dica: 'Coloque a chave "curso" com aspas (simples ou duplas) preenchendo a lacuna.',
    explicacao_erro: 'Escreva "curso" (com aspas) para que o código final seja aluno["curso"].',
    exemplo_codigo: 'dados = {"ano": 2026}\nprint(dados["ano"])',
    saida_esperada: 'Curso selecionado: Python Interativo'
  },
  {
    id: 18,
    modulo_id: 9,
    titulo: 'Adicionando Novos Registros',
    descricao: 'Adicionar ou atualizar um campo de um dicionário é muito simples! Basta referenciar a chave desejada entre colchetes e atribuir o valor com o operador de igual (=).\n\nAdicione a chave "ativo" com o valor booleano True no dicionário "usuario".',
    codigo_inicial: 'usuario = {"username": "guido123"}\n# Adicione a chave ativo abaixo\nusuario[___________] = True\nprint(usuario)',
    regex_validacao: 'usuario\\s*\\[\\s*["\']ativo["\']\\s*\\]\\s*=\\s*True',
    xp_recompensa: 25,
    dica: 'Substitua os underlines escrevendo a string da nova chave "ativo" entre aspas.',
    explicacao_erro: 'Preencha a lacuna com a chave "ativo" entre aspas, resultando em usuario["ativo"] = True.',
    exemplo_codigo: 'carro = {"marca": "Ford"}\ncarro["ano"] = 2020 # Carro agora é {"marca": "Ford", "ano": 2020}',
    saida_esperada: "{'username': 'guido123', 'ativo': True}"
  },
  {
    id: 36,
    modulo_id: 9,
    titulo: 'Removendo Chaves (pop)',
    descricao: 'Para remover um item de um dicionário pela sua chave e obter o valor correspondente ao mesmo tempo, usamos o método ".pop(chave)".\n\nRemova a chave "idade" do dicionário "dados".',
    codigo_inicial: 'dados = {"nome": "Alice", "idade": 24}\n# Delete a chave idade de dados\ndados._________(___________)\nprint(dados)',
    regex_validacao: 'dados\\s*\\.\\s*pop\\s*\\(\\s*["\']idade["\']\\s*\\)',
    xp_recompensa: 25,
    dica: 'Use o método ".pop()" passando a chave textual "idade" como argumento.',
    explicacao_erro: 'Preencha a primeira lacuna com "pop" e a segunda com "idade" entre aspas.',
    exemplo_codigo: 'd = {"x": 1}\nval = d.pop("x") # d torna-se {}',
    saida_esperada: "{'nome': 'Alice'}"
  },
  {
    id: 37,
    modulo_id: 9,
    titulo: 'Verificando Existência de Chaves',
    descricao: 'Para evitar erros ao acessar chaves que talvez não existam, podemos usar o operador "in" para verificar previamente se a chave está presente no dicionário.\n\nVerifique se a chave "admin" está presente no dicionário "permissoes".',
    codigo_inicial: 'permissoes = {"usuario": True, "admin": False}\n# Verifique se a chave "admin" pertence ao dicionário\nif "admin" ____ permissoes:\n    print("Parâmetro de admin localizado")',
    regex_validacao: 'if\\s+["\']admin["\']\\s+in\\s+permissoes\\s*:',
    xp_recompensa: 25,
    dica: 'O operador correto para verificar a presença de uma chave em dicionários é o "in".',
    explicacao_erro: 'Substitua a lacuna com a palavra-chave "in" em letras minúsculas.',
    exemplo_codigo: 'if "chave" in meu_dicionario:',
    saida_esperada: 'Parâmetro de admin localizado'
  },

  // --- MUNDO 10: SINTAXE PYTHÔNICA ---
  {
    id: 19,
    modulo_id: 10,
    titulo: 'Sintaxe Pythônica (List Comprehension)',
    descricao: 'List Comprehension é um recurso poderoso e compacto do Python para criar novas listas a partir de listas existentes de forma concisa e elegante.\n\nSubstitua os underlines pelo operador de multiplicação para criar uma lista com os dobros de cada elemento da lista "numeros".',
    codigo_inicial: 'numeros = [1, 2, 3, 4, 5]\n# Crie a lista com os dobros\ndobros = [x ___ 2 for x in numeros]\nprint(dobros)',
    regex_validacao: 'dobros\\s*=\\s*\\[\\s*x\\s*\\*\\s*2\\s+for\\s+x\\s+in\\s+numeros\\s*\\]',
    xp_recompensa: 30,
    dica: 'O operador aritmético de multiplicação em Python é o asterisco (*).',
    explicacao_erro: 'Substitua ___ pelo caractere de multiplicação *.',
    exemplo_codigo: 'quadrados = [n * n for n in [1, 2, 3]]\nprint(quadrados) # [1, 4, 9]',
    saida_esperada: '[2, 4, 6, 8, 10]'
  },
  {
    id: 38,
    modulo_id: 10,
    titulo: 'Filtrando List Comprehension',
    descricao: 'Podemos filtrar itens em uma List Comprehension adicionando a cláusula condicional "if" ao fim da estrutura.\n\nComplete o código para extrair apenas os números pares da lista "valores" (onde x % 2 == 0).',
    codigo_inicial: 'valores = [1, 2, 3, 4, 5, 6]\n# Pegue apenas os números pares de valores\npares = [x for x in valores ___ x % 2 == 0]\nprint(pares)',
    regex_validacao: 'pares\\s*=\\s*\\[\\s*x\\s+for\\s+x\\s+in\\s+valores\\s+if\\s+x\\s*%\\s*2\\s*==\\s*0\\s*\\]',
    xp_recompensa: 30,
    dica: 'A palavra-chave para injetar filtros condicionais no final de listas compreendidas é "if".',
    explicacao_erro: 'Substitua ___ pela palavra-chave "if".',
    exemplo_codigo: 'maiores = [v for v in [1, 5, 10] if v > 4] # [5, 10]',
    saida_esperada: '[2, 4, 6]'
  },
  {
    id: 39,
    modulo_id: 10,
    titulo: 'O Operador Ternário Pythônico',
    descricao: 'Python suporta expressões condicionais compactadas de linha única, que agem como operadores ternários: "valor_se_verdade se condicao senao valor_se_falso".\n\nComplete o código abaixo usando os operadores de linha para retornar "Par" se num for par, senão "Ímpar".',
    codigo_inicial: 'num = 7\n# Defina resultado como "Par" se par, senão "Ímpar"\nresultado = "Par" ___ num % 2 == 0 ____ "Ímpar"\nprint(resultado)',
    regex_validacao: 'resultado\\s*=\\s*["\']Par["\']\\s+if\\s+num\\s*%\\s*2\\s*==\\s*0\\s+else\\s+["\']Ímpar["\']',
    xp_recompensa: 30,
    dica: 'Preencha a primeira lacuna com a palavra-chave "if" e a segunda com "else".',
    explicacao_erro: 'A primeira lacuna deve conter "if" e a segunda deve conter "else".',
    exemplo_codigo: 'status = "Maior" if idade >= 18 else "Menor"',
    saida_esperada: 'Ímpar'
  },
  {
    id: 40,
    modulo_id: 10,
    titulo: 'Desempacotamento de Variáveis (Unpacking)',
    descricao: 'No Python, você pode extrair elementos de uma tupla ou lista diretamente para múltiplas variáveis distintas na mesma linha de atribuição.\n\nSubstitua os underlines para desempacotar as coordenadas da variável nas variáveis "x" e "y".',
    codigo_inicial: 'coordenadas = (100, 200)\n# Desempacote as duas coordenadas\n___, ___ = coordenadas\nprint(f"X: {x}, Y: {y}")',
    regex_validacao: 'x\\s*,\\s*y\\s*=\\s*coordenadas',
    xp_recompensa: 30,
    dica: 'Coloque a variável de destino "x" no primeiro espaço e a variável "y" no segundo.',
    explicacao_erro: 'A primeira lacuna deve ser substituída por x, e a segunda por y.',
    exemplo_codigo: 'a, b = (1, 2) # a recebe 1, b recebe 2',
    saida_esperada: 'X: 100, Y: 200'
  }
];

export function getPatenteByXp(xp: number): string {
  if (xp >= 950) return 'Lenda do Código 👑';
  if (xp >= 750) return 'Ninja do Python 🥷';
  if (xp >= 550) return 'Mestre de Algoritmos 🧙‍♂️';
  if (xp >= 350) return 'Escritor de Scripts ✍️';
  if (xp >= 150) return 'Programador Júnior 💻';
  return 'Aprendiz de Cobra 🐍';
}
