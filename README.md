# 🇬🇧 UK Planner

Planejador de viagem ao Reino Unido em **um único site estático**: calendário, itinerário, guias de Londres, Manchester e Edimburgo, voos e reservas, orçamento com a cotação que você define, checklist de preparação, contagem regressiva e página "Hoje".

Não há servidor, cadastro nem build. Os seus dados ficam **só no navegador** de quem usa o site.

## Como usar

1. Abra o site e vá em **Configurações** para informar as datas da viagem. A contagem regressiva e a página **Hoje** passam a funcionar.
2. Preencha **Calendário**, **Itinerário**, **Voos & reservas**, **Orçamento** e **Preparação**. Em **Editor completo** dá para personalizar textos, fotos e links.
3. Em **Orçamento → Cotações e meta**, defina quanto vale 1 libra e 1 euro em reais, um acréscimo de IOF/spread e a meta total.

## Meus dados

Em **Configurações → Meus dados** você exporta tudo em um arquivo `.json` e importa em outro aparelho ou navegador. Importar **substitui** os dados do navegador atual. Guarde esse arquivo em local privado: ele contém as suas reservas e links.

## Uso offline

Em endereço `https`, o site abre sem internet depois da primeira visita. Em **Configurações → Uso offline**, use *Preparar para uso offline* para guardar também as fotos e fontes. No celular, escolha "Adicionar à tela inicial" ou "Instalar app" no menu do navegador.

## Publicar no GitHub Pages

1. Envie estes arquivos para a **raiz** de um repositório **público**.
2. Em **Settings → Pages → Build and deployment**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Após cerca de um minuto, o site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

## Arquivos

| Arquivo | Função |
| --- | --- |
| `index.html` | O site inteiro (HTML, CSS e JavaScript) |
| `sw.js` | Service worker: uso offline |
| `manifest.webmanifest`, `icon-*.png` | Instalação como app |
| `.nojekyll` | Impede o GitHub Pages de processar o site com Jekyll |

## Observações

- Fontes vêm do Google Fonts e fotos do Unsplash; sem internet, ficam disponíveis só depois de *Preparar para uso offline*.
- O `index.html` inclui `noindex` para não aparecer em buscadores. Para torná-lo indexável, apague a linha `<meta name="robots" ...>`.
- Para atualizar o site depois, substitua os arquivos no repositório. Os dados de cada pessoa continuam no navegador dela.
- **Não envie o seu `meus-dados-*.json` para um repositório público.** O `.gitignore` já ignora esses arquivos.
