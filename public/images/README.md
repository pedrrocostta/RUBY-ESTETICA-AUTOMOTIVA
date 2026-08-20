# Pasta de Imagens

Esta pasta organiza todas as imagens do site por categoria.

## Estrutura

```
public/images/
├── hero/              # Imagens da seção Hero (primeira dobra)
├── gallery/           # Galeria geral de fotos da empresa/estúdio
├── before-after/      # Fotos de ANTES e DEPOIS (comparador)
├── services/          # Fotos ilustrativas dos serviços
��── testimonials/      # Fotos de clientes/avaliações
```

## Hero (`/hero/`)

Imagem principal da primeira dobra. Recomendado:
- Foto do estúdio, de um carro em destaque ou composição automotiva premium
- Proporção 16:9 ou 4:3
- Resolução mínima 1920×1080 px
- Formato: WebP (preferido) ou PNG/JPG

## Galeria (`/gallery/`)

Fotos do ambiente, equipe, equipamentos, detalhes do estúdio.
- Use nomes descritivos: `estudio-01.webp`, `equipe-02.webp`, `detalhe-polidor.webp`

## Antes e Depois (`/before-after/`)

**IMPORTANTE**: O comparador interativo espera pares de arquivos com nomenclatura padronizada:

```
resultado-01-antes.jpg   →  resultado-01-depois.jpg
resultado-02-antes.jpg   →  resultado-02-depois.jpg
resultado-03-antes.jpg   →  resultado-03-depois.jpg
...
```

- Use a **mesma base** (`resultado-01`, `resultado-02`, etc.)
- Sufixos: `-antes` e `-depois`
- Formato: JPG ou WebP (WebP recomendado)
- Mesma proporção e enquadramento nas duas fotos para melhor efeito
- Resolução sugerida: 1200×900 px ou maior

O componente `BeforeAfter` (em `src/components/sections/BeforeAfter.tsx`) detecta automaticamente estes arquivos.

## Serviços (`/services/`)

Fotos ilustrativas para cards de serviço (opcional).
- Nomes sugeridos: `lavagem-detalhada.webp`, `higienizacao-interna.webp`, `polimento.webp`

## Depoimentos (`/testimonials/`)

Fotos de clientes (com autorização) ou avatares.
- Nomes: `cliente-01.webp`, `cliente-02.webp`

## Boas práticas

1. **Otimize antes de subir**: use ferramentas como Squoosh, ImageOptim ou `sharp`
2. **WebP preferido**: menor tamanho, mesma qualidade
3. **Nomes em kebab-case**: `minha-foto.webp` (sem espaços, sem acentos)
4. **Alt text**: descreva a imagem no componente que a usa (acessibilidade)
5. **Não use fotos de stock genéricas** como se fossem trabalho real da empresa

## Placeholders

Enquanto não houver fotos reais, os componentes exibem placeholders elegantes com instruções de onde colocar os arquivos.
