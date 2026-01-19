
# Alejandro - Sitio Web Profesional

Sitio web profesional desarrollado con React, Vite, Tailwind CSS y Supabase.

## 🚀 Tecnologías

- **Frontend**: React 18 + TypeScript + Vite
- **Estilos**: Tailwind CSS + shadcn/ui
- **Backend**: Supabase
- **Despliegue**: Netlify
- **Dominio**: GoDaddy

## 📋 Requisitos previos

- Node.js 18 o superior
- npm o yarn
- Cuenta en Supabase
- Cuenta en Netlify
- Dominio en GoDaddy

## 🛠️ Instalación

1. Clona el repositorio
2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Copia el archivo de variables de entorno:
   ```bash
   cp .env.example .env
   ```

4. Configura las variables de entorno en `.env`

## 🏃‍♂️ Desarrollo

```bash
npm run dev
```

## 🏗️ Build

```bash
npm run build
```

## 🌐 Despliegue

El sitio se despliega automáticamente en Netlify cuando se hace push a la rama main.

## 📝 Variables de entorno

- `VITE_SUPABASE_URL`: URL de tu proyecto Supabase
- `VITE_SUPABASE_ANON_KEY`: Clave pública de Supabase
  