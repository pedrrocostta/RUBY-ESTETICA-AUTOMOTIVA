# Pasta da Marca (Brand)

Esta pasta contém os arquivos oficiais da identidade visual da Ruby Estética Automotiva.

## Onde colocar a logo principal

Coloque o arquivo da logo completa (símbolo + texto "RUBY ESTÉTICA AUTOMOTIVA") aqui com um destes nomes:

- `ruby-logo.png` — **Recomendado** (PNG com transparência, 400×400 px ou maior)
- `ruby-logo.svg` — **Ideal** (Vetorial, escala perfeita em qualquer tamanho)

O sistema procura nestes nomes **nesta ordem**. O primeiro encontrado será usado.

## Onde colocar apenas o símbolo

Para uso em favicon, ícones pequenos ou contextos onde só o símbolo geométrico (o "rubi") aparece:

- `ruby-symbol.png` — PNG quadrado com transparência (200×200 px ou maior)
- `ruby-symbol.svg` — Vetorial quadrado

## Formatos aceitos

| Formato | Uso recomendado |
|---------|-----------------|
| `.svg`  | **Melhor** — escala infinita, arquivo leve |
| `.png`  | Bom — use resolução alta (400px+ no lado maior) |
| `.webp` | Aceito — mas prefira SVG ou PNG |

## Tamanhos recomendados

- **Logo principal**: mínimo 400×200 px (proporção ~2:1), ideal 800×400 px
- **Símbolo**: quadrado, mínimo 200×200 px, ideal 512×512 px

## Como funciona

O componente `BrandLogo` (em `src/components/layout/BrandLogo.tsx`) tenta carregar os arquivos na ordem acima. Se **nenhum** arquivo for encontrado, exibe um **fallback tipográfico elegante** usando a fonte Oxanium.

**Não é necessário editar nenhum código** — basta colocar o arquivo na pasta correta com o nome correto.

## Exemplo de estrutura final

```
public/brand/
├── ruby-logo.svg        ← Logo oficial (vetorial)
├── ruby-symbol.svg      ← Símbolo isolado (vetorial)
��── README.md            ← Este arquivo
```
