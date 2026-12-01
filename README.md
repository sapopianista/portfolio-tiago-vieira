# Portfólio Pessoal 3D — Tiago Vieira

Portfólio interativo em 3D desenvolvido com **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber**, **Framer Motion** e **Lenis Smooth Scroll**.

## Como Rodar Localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Como Editar Seus Dados (Estrutura Mock-First)

Você **não precisa mexer no código dos componentes ou da cena 3D** para atualizar suas informações:

1. **Dados Pessoais, Título do Hero e Links Sociais:** edite `src/data/profile.ts`.
2. **Sobre mim, O que eu faço, Experiências, Formação, Projetos e Tecnologias (PT & EN):** edite `src/data/content.ts` procurando os comentários `// [EDITAR AQUI]`.
3. **Concepts do Avatar 3D:** as imagens conceituais geradas a partir do seu vídeo estão salvas em `public/concepts/` (`avatar-hero-concept.jpg` e `avatar-setup-concept.jpg`), prontas para usar como referência no Blender, Tripo3D ou Meshy caso queira evoluir o modelo procedural para um `.glb` esculpido.

## Deploy Gratuito na Vercel

1. Suba este repositório no seu GitHub (`github.com/sapopianista`).
2. Importe o repositório em [vercel.com](https://vercel.com) e clique em **Deploy**.
