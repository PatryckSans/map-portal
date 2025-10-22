# Map Portal

Portal de gráficos e mapas desenvolvido com React, TypeScript e Ant Design.

## 🚀 Tecnologias

- **React 18** com TypeScript
- **Ant Design** como biblioteca de UI
- **Vite** como bundler e ferramenta de desenvolvimento
- **Styled Components** para estilização customizada
- **React Router DOM** para roteamento
- **React i18next** para internacionalização
- **Axios** para requisições HTTP
- **ESLint + Prettier** para qualidade de código
- **Husky + Lint-staged** para validações pre-commit

## 📦 Instalação

```bash
# Instalar dependências
pnpm install

# Configurar husky
pnpm prepare
```

## 🔧 Desenvolvimento

```bash
# Executar em modo de desenvolvimento
pnpm dev

# Build de produção
pnpm build

# Preview do build
pnpm preview

# Linting
pnpm lint

# Formatação de código
pnpm format
```

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes organizados por Atomic Design
│   ├── atoms/          # Componentes básicos
│   ├── molecules/      # Combinações de atoms
│   └── organisms/      # Componentes complexos
├── pages/              # Páginas da aplicação
├── views/              # Views específicas
├── hooks/              # Custom hooks
├── services/           # Serviços e APIs
│   └── api/           # Configuração do Axios
├── types/              # Definições de tipos TypeScript
├── themes/             # Configuração de temas
├── styles/             # Estilos globais
├── i18n/              # Configuração de internacionalização
├── utils/              # Funções utilitárias
└── config/             # Configurações gerais
```

## 🎨 Customização do Tema

O tema pode ser customizado em `src/themes/index.ts`:

```typescript
export const theme = {
  colors: {
    primary: '#1890ff',
    secondary: '#52c41a',
    background: '#141414',
    text: '#ffffff',
  },
  fonts: {
    family: 'Montserrat, sans-serif',
    sizes: {
      sm: '12px',
      md: '16px',
      lg: '20px',
    },
  },
}
```

## 🌐 Internacionalização

O projeto suporta múltiplos idiomas através do react-i18next. As traduções estão em `src/i18n/locales/`.

Para usar traduções nos componentes:

```typescript
import { useTranslation } from 'react-i18next'

const { t } = useTranslation()
const text = t('navigation.maps')
```

## 🔌 API e Axios

A instância do Axios está configurada em `src/services/api/index.ts` com:

- Base URL configurável via variável de ambiente
- Interceptadores para tratamento de erros
- Timeout de 10 segundos

### Variáveis de Ambiente

Copie `.env.example` para `.env` e configure:

```
VITE_API_BASE_URL=http://localhost:3001/api
```

## 📱 Responsividade

O projeto inclui breakpoints configurados no tema para responsividade:

```typescript
breakpoints: {
  xs: '480px',
  sm: '576px',
  md: '768px',
  lg: '992px',
  xl: '1200px',
  xxl: '1600px',
}
```

## 🧩 Padrões de Desenvolvimento

### Componentes

Cada componente deve ter:

- `index.tsx` - Componente principal
- `ComponentName.styles.ts` - Estilos com styled-components
- `ComponentName.types.ts` - Definições de tipos

### Atomic Design

- **Atoms**: Botões, inputs, labels
- **Molecules**: Formulários, cards simples
- **Organisms**: Header, sidebar, layouts complexos

## 🚀 Deploy

```bash
# Build de produção
pnpm build

# Os arquivos estarão em dist/
```

## 📄 Licença

Este projeto é privado e destinado ao uso pessoal.
