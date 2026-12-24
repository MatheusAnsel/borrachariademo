# Demo Pneus: template de site para borracharia móvel

Next.js 15 + Tailwind, export estático. Todos os dados são fictícios.

## Rodar

```bash
npm ci
npm run dev
npm run build
```

## Personalizar por cliente

- `src/lib/dados.ts`: nome, telefone, WhatsApp, horário, bases, bairros, avaliações e fotos.
- `src/components/Hero.tsx`: texto do topo (quantidade de bases) e `SeloSocorro` em `Arte.tsx` (horário).
- `src/app/layout.tsx`: horário do schema.org.
- `public/img`: logo, ícones, imagem de compartilhamento e fotos.
- `GOOGLE_PLACES_API_KEY` (opcional): busca nota e avaliações reais no build.
