# Publicacao no GitHub Pages e Otimizacao Maxima de SEO

Este plano prepara a aplicacao de **Nutricionista Fernanda Freitas (Metodo Viver Bem)** para publicacao automatica em subpasta do GitHub Pages via GitHub Actions e implementa otimizacao completa de SEO tecnico, compartilhamento social e dados estruturados para buscas organicas.

## Revisao do Usuario e Decisoes Confirmadas

> [!IMPORTANT]
> As configuracoes abaixo refletem diretamente as escolhas confirmadas por voce e garantem que o site funcione automaticamente em subpastas do GitHub Pages sem ajustes manuais de codigo a cada publicacao.

- **Endereco no GitHub Pages**: Configurado para subpasta (`usuario.github.io/repositorio`) com caminho base relativo e resolucao segura de imagens e ativos estaticos.
- **Publicacao Automatica**: Fluxo pronto de **GitHub Actions** que compila e publica o site no GitHub Pages automaticamente a cada envio para o ramo principal, preenchendo a URL real do repositorio nos arquivos de indexacao.
- **Prioridades de Busca (SEO)**: Otimizacao semantica equilibrada para *nutricionista online*, *saude da mulher*, *comportamento alimentar sem dietas restritivas*, *atendimento em Sao Paulo e todo o Brasil*, *compulsao alimentar* e *ganho de massa muscular*.

## 1. Visao Geral e Conceito Central

- **O que sera entregue**: Preparacao completa de build estatico portavel para hospedagem gratuita no GitHub Pages, somada a camada maxima de SEO on-page, metadados sociais (WhatsApp, Instagram, LinkedIn, X/Twitter) e marcacao semantica avancada para buscadores.
- **Publico-alvo**: Mulheres em Sao Paulo e em todo o Brasil que buscam acompanhamento nutricional 100% online para saude da mulher, compulsao alimentar, ganho de massa muscular e construcao de uma relacao leve com a comida sem dietas restritivas.
- **Valor principal**: Imagens e estilos carregam perfeitamente em qualquer subpasta do GitHub Pages, o compartilhamento do link no WhatsApp exibe cartao visual rico e os mecanismos de busca compreendem com precisao os servicos, planos e perguntas frequentes.

## 2. Experiencia do Usuario e Design Visual

- **Identidade Visual Preservada**: Mantem integralmente a direcao editorial acolhedora atual, com paleta manteiga suave (`#FBF7EC` e `#F5ECD7`), marrom espresso (`#3B281E` e `#4A3224`), ouro e rosa suave nos planos recomendados, alem da tipografia arredondada (`Fraunces`, `Nunito` e `Dancing Script`).
- **Identidade na Aba do Navegador e Compartilhamento**:
  - Inclusao de icone vetorial proprio (favicon e icone Apple Touch) harmonizado com a paleta marrom e dourada para evitar icone generico de navegador.
  - Cartao social (OpenGraph e Twitter) usando imagem editorial do site para gerar previa atrativa ao enviar o link no WhatsApp ou redes sociais.
- **Semantica Visual e Acessibilidade**:
  - Hierarquia limpa de titulos (`H1` unico focado na proposta central, `H2` e `H3` estruturados por secao) e textos alternativos (`alt`) ricos e naturais nas fotografias, fortalecendo tanto a acessibilidade por leitores de tela quanto a indexacao em busca de imagens.
  - Fluxo visual enxuto preservando o botao exclusivo `"Tirar duvidas e conhecer o metodo"`, a escala reduzida do Plano Prata, o destaque de Ouro e Diamante e os campos abertos de `"Outro"` no pre-agendamento.

## 3. Principais Decisoes de Produto e Arquitetura

- **Decisao 1: Caminho Base Relativo e Empacotamento Seguro de Imagens**
  - *Abordagem escolhida*: Configurar o empacotador Vite com caminho base flexivel (`./` por padrao ou prefixo do repositorio em producao no GitHub Actions) e converter referencias de imagens locais para importacoes diretas de modulo ou resolucao via URL base da aplicacao.
  - *Por que*: Em subpastas como `usuario.github.io/repositorio/`, caminhos absolutos iniciados por barra (`/assets/...`) quebram com erro 404. Resolver os ativos com a base correta elimina imagens quebradas tanto no preview quanto no GitHub Pages.
  - *Alternativa descartada*: Fixar manualmente o nome de um repositorio no codigo, o que quebraria o site caso o repositorio fosse renomeado ou clonado.

- **Decisao 2: Automacao Inteligente de URL Canonica, Sitemap e Robots no Deploy**
  - *Abordagem escolhida*: Incluir um fluxo oficial de GitHub Actions que detecta automaticamente o usuario e o nome do repositorio no GitHub para gerar a URL canonica correta, atualizar o mapa do site (`sitemap.xml`), o arquivo de rastreamento (`robots.txt`) e as tags `og:url` / `og:image`, alem de resolucao em tempo de execucao no cliente quando necessario.
  - *Por que*: O Google e os cartoes de compartilhamento do WhatsApp exigem URLs absolutas validas. Automatizar isso no build evita que voce precise editar enderecos manualmente.
  - *Alternativa descartada*: Deixar URLs genericas ou vazias no `sitemap.xml`, o que prejudicaria a validacao no Google Search Console.

- **Decisao 3: Dados Estruturados Completos (Schema.org JSON-LD)**
  - *Abordagem escolhida*: Inserir marcacao JSON-LD unificada descrevendo a profissional e o servico (`Person` e `ProfessionalService` com registro CRN-3 96784/P, area de atendimento em Sao Paulo e Brasil 100% online), catalogo dos tres planos (`OfferCatalog` para Prata, Ouro e Diamante) e perguntas frequentes (`FAQPage` sincronizado com as duvidas da pagina).
  - *Por que*: Permite que o Google compreenda especialidades, valores, modalidade online e perguntas frequentes diretamente para exibicao em resultados enriquecidos, respeitando os limites recomendados de titulo (30 a 60 caracteres) e meta descricao (120 a 160 caracteres).
  - *Alternativa descartada*: Inserir blocos escondidos de texto ou excesso de palavras-chave repetidas, pratica penalizada pelos buscadores.

## 4. Arquitetura Tecnica e Estrategia de Dados *(Referencia Tecnica)*

```text
+-------------------------------------------------------------------------+
|                    FLUXO DE BUILD E PUBLICACAO (CI/CD)                  |
|                                                                         |
|  [Push para main] --> [GitHub Actions: Build Vite com BASE_URL]         |
|                             |                                           |
|                             +--> Injeta URL real do Pages em:           |
|                             |    canonical, og:url, og:image,           |
|                             |    sitemap.xml e robots.txt               |
|                             v                                           |
|                      [Artefato Estatico + .nojekyll + 404.html]         |
|                             |                                           |
|                             v                                           |
|                      [Deploy automatico no GitHub Pages]                |
+-------------------------------------------------------------------------+
                                    |
                                    v
+-------------------------------------------------------------------------+
|                  CAMADA DE SEO E EXPERIENCIA NO NAVEGADOR               |
|                                                                         |
|  +---------------------------+    +----------------------------------+  |
|  | Metadados & Descoberta    |    | Conteudo Semantico & Conversao   |  |
|  | - Title (50-60 chars)     |    | - Landmarks (<header>, <main>,   |  |
|  | - Description (145-158ch) |    |   <section>, <footer>)           |
|  | - OpenGraph & Twitter     |    | - Imagens portaveis (BASE_URL)   |
|  | - JSON-LD: Servico,       |    | - Metodo Viver Bem (3 etapas)    |
|  |   Planos e FAQPage        |    | - Planos + Pre-agendamento       |
|  +---------------------------+    +----------------------------------+  |
+-------------------------------------------------------------------------+
```

- **Modelo de Metadados e Estado**:
  - Os dados estruturados de profissional, planos, etapas do metodo e perguntas frequentes continuam centralizados em uma unica fonte de verdade tipada, garantindo consistencia entre o conteudo visivel na pagina e o JSON-LD lido pelos buscadores.
  - Em tempo de execucao no cliente, caso o site seja aberto em um ambiente temporario sem URL fixa de producao, o script de metadados atualiza dinamicamente o link canonico e `og:url` com a origem atual do navegador.
- **Compatibilidade com Roteamento e Arquivos Estaticos no GitHub Pages**:
  - Inclusao de arquivo marcador `.nojekyll` para impedir que o servidor do GitHub Pages ignore pastas ou ativos, arquivo `404.html` redirecionando graciosamente rotas desconhecidas para a pagina principal e `robots.txt` + `sitemap.xml` validos.
- **Guia Rapido de Ativacao no Repositorio**:
  - Ao finalizar a implementacao, incluiremos instrucoes curtas e diretas (apenas ativar GitHub Pages com origem "GitHub Actions" nas configuracoes do repositorio) para que o site entre no ar imediatamente.
