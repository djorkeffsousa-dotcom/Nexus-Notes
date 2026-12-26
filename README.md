# Nexus Notes

Aplicativo mobile de gerenciamento de anotações e lembretes pessoais, desenvolvido com React Native, Expo e TypeScript.

> Status: em desenvolvimento — versão inicial prevista: 0.1.0.

## Objetivo

O Nexus Notes tem como objetivo auxiliar os usuários na organização de informações, tarefas e compromissos do cotidiano. A aplicação permitirá criar, consultar, editar e excluir anotações, além de agendar lembretes por meio de notificações locais, sem depender de conexão com a internet.

## Funcionalidades previstas

- [ ] Criar anotações.
- [ ] Listar anotações.
- [ ] Editar anotações.
- [ ] Excluir anotações.
- [ ] Pesquisar anotações.
- [ ] Fixar anotações importantes.
- [ ] Armazenar anotações localmente.
- [ ] Definir data e hora para lembretes.
- [ ] Receber notificações locais.
- [ ] Alterar e cancelar lembretes.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
| --- | --- |
| TypeScript | Linguagem de programação |
| React Native | Desenvolvimento mobile |
| Expo | Ambiente de desenvolvimento e execução |
| npm | Gerenciamento de dependências |
| Git | Controle de versão |
| GitHub | Hospedagem do código-fonte |

### Tecnologias planejadas

| Tecnologia | Finalidade |
| --- | --- |
| Expo SQLite | Persistência local de dados |
| Expo Notifications | Agendamento de notificações locais |
| React Navigation | Navegação entre telas |
| Jest | Testes automatizados |

## Pré-requisitos

- Node.js LTS compatível com o Expo SDK do projeto.
- npm.
- Git.
- Expo Go compatível com o SDK do projeto, instalado no dispositivo físico, ou um emulador configurado.

Ferramentas opcionais: Visual Studio Code, Android Studio e Xcode (macOS).

## Instalação

1. Clone o repositório utilizando a URL disponível na opção **Code** do GitHub:

   ```bash
   git clone <URL-DO-REPOSITORIO>
   ```

2. Acesse a pasta clonada e, se necessário, a subpasta que contém o arquivo `package.json`.

3. Instale as dependências:

   ```bash
   npm ci
   ```

## Execução

Na pasta que contém o `package.json`, execute:

```bash
npx expo start
```

### Dispositivo físico

1. Instale o Expo Go.
2. Conecte o computador e o dispositivo à mesma rede Wi-Fi.
3. Escaneie o QR Code apresentado no terminal utilizando o Expo Go no Android ou a câmera no iOS.

### Emulador Android

1. Inicialize um dispositivo virtual no Android Studio.
2. Inicie o servidor de desenvolvimento.
3. Pressione `a` no terminal do Expo.

### Problemas de conexão

Caso a conexão pela rede local não funcione, tente:

```bash
npx expo start --tunnel
```

## Roadmap

| Etapa | Descrição | Status |
| --- | --- | --- |
| 01 | Configuração do ambiente e repositório | Em andamento |
| 02 | Arquitetura do projeto | Pendente |
| 03 | Identidade visual | Pendente |
| 04 | Interfaces de anotações | Pendente |
| 05 | Persistência e CRUD | Pendente |
| 06 | Pesquisa e fixação de notas | Pendente |
| 07 | Lembretes e notificações | Pendente |
| 08 | Testes e publicação | Pendente |

## Fluxo de desenvolvimento

O projeto utiliza branches por demanda, commits descritivos e Pull Requests para revisão das alterações antes da integração à branch `main`.

- Sprint atual: 01.
- Demanda atual: NOT-001 — Configuração do ambiente e repositório.
- Branch: `chore/NOT-001-project-setup`.

## Autor

Nilson Rodrigues Sousa — Desenvolvedor Full Stack.

Projeto autoral de portfólio desenvolvido em uma simulação de ambiente profissional de engenharia de software (Nexus Software).

## Licença

A definir.
