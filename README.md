<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo/horizontal-negativo.svg">
    <img src="assets/logo/horizontal.svg" width="340" alt="Tributare Contabilidade">
  </picture>
</p>

<p align="center">
  Site institucional da Tributare Contabilidade, escritório de contabilidade em Contagem, MG,<br>
  com foco em planejamento tributário.
</p>

![Abertura do site, com o título "Entenda os impostos da sua empresa e planeje melhor"](docs/abertura.png)

## Sobre o projeto

Página única que apresenta os serviços do escritório, explica os regimes tributários em português simples e leva o visitante a conversar pelo WhatsApp.

**Situação:** em desenvolvimento. Os textos ainda passam pela aprovação da contadora responsável.

## Funcionalidades

- **Comparador de regimes:** mostra sobre qual valor o imposto de renda da empresa é calculado no Lucro Presumido e no Lucro Real, conforme o lucro informado. É um exemplo simplificado e não substitui a análise de um contador.
- **Montador de mensagem:** o visitante escolhe o perfil e os assuntos, e o texto do WhatsApp é escrito na hora.
- **Contato por serviço:** cada serviço abre o WhatsApp com uma mensagem própria.
- **Botão de WhatsApp sempre à mão** no celular.

![Comparador entre Lucro Presumido e Lucro Real](docs/comparador.png)

## Tecnologia

HTML, CSS e JavaScript puros, sem framework, dependências ou etapa de build.

- **Adaptável:** layout pensado primeiro para o celular.
- **Acessível:** navegação por teclado, foco visível e respeito à preferência por menos movimento.
- **Resistente:** sem JavaScript, o conteúdo e os links de contato continuam funcionando.
- **Privado:** sem cookies nem rastreadores, e nenhum dado do visitante é armazenado. As fontes são servidas pelo próprio site.
- **Pronto para busca:** título, descrição e dados estruturados do [Schema.org](https://schema.org/AccountingService).

## Como executar

```bash
git clone https://github.com/aasantoos/tributare.git
cd tributare
```

Abra o `index.html` no navegador. Se preferir um servidor local e tiver o Python instalado:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Estrutura

```text
.
├── index.html          Conteúdo da página
├── css/estilo.css      Cores, tipografia e layout
├── js/site.js          Comparador, montador de mensagem e animações
├── assets/
│   ├── fonts/          Fontes do site
│   └── logo/           Logotipo em SVG e PNG
└── docs/               Imagens deste README
```

As cores ficam em variáveis no início do `css/estilo.css`.

## Publicação

O site é estático e pode ser servido por qualquer hospedagem de arquivos. A publicação prevista é no Cloudflare Pages, sem comando de build e com a raiz do repositório como pasta de saída.

## Contato

**Tributare Contabilidade**<br>
Responsável: Maria José dos Santos Oliveira, contadora, CRC MG 093586/O

[WhatsApp](https://wa.me/5531992589473) · [E-mail](mailto:tributare@hotmail.com) · [Instagram](https://www.instagram.com/tributare_contabilidade)

## Direitos e licenças

O nome, o logotipo e os textos pertencem à Tributare Contabilidade e não podem ser reutilizados sem autorização.

Recursos de terceiros:

- Fontes [Red Hat Display e Red Hat Text](https://github.com/RedHatOfficial/RedHatFont), licença SIL Open Font License 1.1
- Ícones [Lucide](https://lucide.dev), licença ISC
