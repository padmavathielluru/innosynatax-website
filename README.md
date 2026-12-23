# React + TypeScript + Vite

## Build

**Node.js 18+ is required** (Vite 6). If you use [nvm](https://github.com/nvm-sh/nvm):

```bash
nvm use   # reads .nvmrc
npm install
npm run build
```

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config({
  extends: [
    // Remove ...tseslint.configs.recommended and replace with this
    ...tseslint.configs.recommendedTypeChecked,
    // Alternatively, use this for stricter rules
    ...tseslint.configs.strictTypeChecked,
    // Optionally, add this for stylistic rules
    ...tseslint.configs.stylisticTypeChecked,
  ],
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config({
  plugins: {
    // Add the react-x and react-dom plugins
    'react-x': reactX,
    'react-dom': reactDom,
  },
  rules: {
    // other rules...
    // Enable its recommended typescript rules
    ...reactX.configs['recommended-typescript'].rules,
    ...reactDom.configs.recommended.rules,
  },
})
```

## Contact form email

The form posts to the Vercel function `api/contact.ts`, which sends through [Resend](https://resend.com).
Set these in Vercel under Project > Settings > Environment Variables, then redeploy:

| Variable | Required | Default |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | none. Never commit it or prefix it with `VITE_` |
| `CONTACT_TO` | no | `info@innosyntaxsolutions.com` |
| `CONTACT_FROM` | no | `Innosyntax Website <onboarding@resend.dev>` |

Until your domain is verified in Resend, mail can only go to the Resend account's own address.
`npm run dev` does not serve `/api`; use `vercel dev` to try the form locally.

Run tests with `npm test`.
