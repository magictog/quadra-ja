# QuadraJá · aluguel de quadras em São Paulo

Trabalho da UC de Usabilidade, desenvolvimento web, mobile e jogos.

## Integrantes

- Felipe Oliveira Soares
- Gabriel de Almeida do Carmo
- Gabriel Fornicola Amorim
- Matheus Tognon Siqueira
- Thiago Ferreira Lima Gonçalves

## A aplicação

Um site para achar e reservar quadras esportivas (society, futsal, tênis, beach tennis, vôlei, basquete e handebol). As 25 quadras são reais, de São Paulo, pesquisadas no Google Maps e nos sites oficiais. As reservas e os preços de exemplo são fictícios: só a SilverGold publica o preço (R$ 175/h).

**O problema que o site resolve.** Na pesquisa, 24 das 25 quadras não mostram o preço e nenhuma tem agenda online: tudo é pelo WhatsApp. Por isso o site mostra o preço no card, os horários livres na hora de reservar e a regra de cancelamento antes do pagamento.

## Site no ar

https://magictog.github.io/quadra-ja/

O GitHub Pages publica o site sozinho a cada commit na `main` (arquivo `.github/workflows/deploy.yml`).

## Como rodar no computador

```bash
npm install
npm run dev             # abre em http://localhost:5173/quadra-ja/
```

## Onde os dados ficam

As reservas, os usuários e os anúncios ficam guardados no próprio navegador (`localStorage`), em três listas: `reservas`, `usuarios` e `anuncios`. Começamos com a API de testes CrudCrud, como na aula, mas ela saiu do ar. Como só os services mexiam nos dados, trocamos apenas a pasta `services`: os contexts e as telas continuaram iguais.

Cada navegador tem os seus próprios dados. Para começar do zero, é só limpar os dados do site no navegador.

## As 15 telas

| # | Tela | Rota |
|---|---|---|
| 1 | Início | `/` |
| 2 | Esportes | `/esportes` |
| 3 | Buscar quadras | `/quadras` |
| 4 | Detalhe da quadra | `/quadras/:id` |
| 5 | Escolher horário | `/quadras/:id/horario` |
| 6 | Resumo da reserva | `/reserva/resumo` |
| 7 | Pagamento (simulado) | `/reserva/pagamento` |
| 8 | Reserva confirmada | `/reserva/confirmada/:id` |
| 9 | Login | `/entrar` |
| 10 | Cadastro | `/cadastro` |
| 11 | Minhas reservas | `/minhas-reservas` |
| 12 | Perfil | `/perfil` |
| 13 | Cadastrar minha quadra | `/anunciar` |
| 14 | Como funciona | `/como-funciona` |
| 15 | Ajuda e contato | `/ajuda` |

Wireframes das telas mobile (baixa fidelidade, 360 px): pasta [`/wireframes`](./wireframes), um arquivo por tela (`tela_01.png` a `tela_15.png`).

## Componentes e variações

| Componente | Onde aparece | Variações |
|---|---|---|
| `QuadraCard` | Início, Buscar quadras | padrão, `--compacto` (destaques do Início), `--gratis` (quadra pública) |
| `ReservaCard` | Minhas reservas | padrão, `--cancelada` |
| `SeletorHorario` | Escolher horário, modal Remarcar | horário livre, `--escolhido`, ocupado ou já passou (desativado) |
| `RemarcarModal` | Minhas reservas | — |
| `FormularioUsuario` | Cadastro, Perfil | vazio (cadastro) ou preenchido (edição) |
| `Header` | todas as telas | menu fechado ou `--aberto` (celular) |
| `Rodape` | todas as telas | — |
| botão (`.botao`) | todas as telas | `--primario`, `--secundario`, `--perigo`, `--largo`, desativado |
| selo (`.selo`) | cards, detalhe | padrão, `--gratis`, `--cancelada` |
| formulário (`.formulario`) | Login, Cadastro, Perfil, Pagamento, Anunciar, Ajuda | — |

## Organização dos arquivos

```
src/
  App.tsx            rotas + Providers
  main.tsx           carrega os estilos globais
  components/        uma pasta por componente: Nome.tsx + Nome.css (BEM)
  pages/             uma pasta por tela: Nome.tsx + Nome.css
  contexts/          ReservasContext (reservas) e UsuarioContext (login)
  services/          api.ts (ler e salvar listas no navegador) e um service por recurso
  types/             Quadra, Reserva, Usuario
  data/              quadrasIniciais.ts (as 25 quadras) e esportes.ts
  utils/             formatos.ts (datas e preço)
  styles/            variables.css, global.css, botao.css, formulario.css
public/fotos/        fotos das quadras
```

## Conceitos da disciplina usados

- **Separação de responsabilidades:** só os services mexem nos dados salvos; os contexts guardam o estado; as telas mostram. Foi isso que permitiu trocar o CrudCrud pelo navegador mexendo só nos services.
- **Context + hook próprio:** `useReservas()` e `useUsuario()`.
- **Estado derivado com `filter`:** a busca, os horários ocupados e as abas de Minhas reservas saem da mesma lista, sem cópias.
- **Criar × alterar (o antigo POST × PUT):** criar reserva acrescenta um item novo com `_id`; remarcar e cancelar trocam o item que já existe (cancelar não apaga, muda o `status`).
- **Imutabilidade:** spread (`{ ...reserva, status: "cancelada" }`) e `map` para trocar só o item alterado.
- **Componente reaproveitado:** `SeletorHorario` (tela e modal) e `FormularioUsuario` (cadastro e perfil).
- **Modal que bloqueia o fundo:** `position: fixed; inset: 0`, como o TaskModal.

## Créditos

- Fotos: sites oficiais das quadras ou perfil de cada uma no Google Maps. O crédito aparece embaixo da foto, na tela de detalhe.
- Ícones: [Lucide](https://lucide.dev).
