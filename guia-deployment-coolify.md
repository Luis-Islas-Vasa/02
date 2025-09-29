# 🚀 GUÍA COMPLETA: DEPLOY EN COOLIFY PASO A PASO

## 📊 **RESUMEN DE ARCHIVOS CREADOS**

He creado **19 archivos** necesarios para tu WhatsApp CRM Multi-Tenant:

### **📋 ARCHIVOS RAÍZ (3)**
- ✅ `docker-compose.yml` - Configuración principal de Docker
- ✅ `.env.example` - Template de variables de entorno
- ✅ `.gitignore` - Archivos a ignorar en Git

### **🔧 ARCHIVOS BACKEND (5)**
- ✅ `backend_Dockerfile` → `backend/Dockerfile`
- ✅ `backend_package.json` → `backend/package.json`
- ✅ `backend_tsconfig.json` → `backend/tsconfig.json`
- ✅ `backend_server.ts` → `backend/src/server.ts`
- ✅ `prisma_schema.prisma` → `backend/prisma/schema.prisma`

### **⚛️ ARCHIVOS FRONTEND (11)**
- ✅ `frontend_Dockerfile` → `frontend/Dockerfile`
- ✅ `frontend_nginx.conf` → `frontend/nginx.conf`
- ✅ `frontend_package.json` → `frontend/package.json`
- ✅ `frontend_tsconfig.json` → `frontend/tsconfig.json`
- ✅ `frontend_vite.config.ts` → `frontend/vite.config.ts`
- ✅ `frontend_tailwind.config.js` → `frontend/tailwind.config.js`
- ✅ `frontend_postcss.config.js` → `frontend/postcss.config.js`
- ✅ `frontend_index.html` → `frontend/index.html`
- ✅ `frontend_App.tsx` → `frontend/src/App.tsx`
- ✅ `frontend_index.tsx` → `frontend/src/index.tsx`
- ✅ `frontend_index.css` → `frontend/src/index.css`

---

## 🎯 **ESTRUCTURA FINAL REQUERIDA**

Tu repositorio debe quedar exactamente así:

```
tu-repositorio/
├── docker-compose.yml              # ✅ Configuración principal
├── .env.example                   # ✅ Variables de entorno
├── .gitignore                     # ✅ Archivos a ignorar
├── README.md                      # 📄 Esta guía
│
├── backend/                       # 📁 Servidor Node.js
│   ├── Dockerfile                 # 🐳 Imagen Docker
│   ├── package.json              # 📦 Dependencias
│   ├── tsconfig.json             # ⚙️ Config TypeScript
│   ├── src/
│   │   └── server.ts             # 🚀 Servidor principal
│   └── prisma/
│       └── schema.prisma         # 🗄️ Schema DB
│
└── frontend/                      # 📁 App React
    ├── Dockerfile                # 🐳 Imagen Docker
    ├── nginx.conf                # 🌐 Config Nginx
    ├── package.json              # 📦 Dependencias
    ├── tsconfig.json             # ⚙️ Config TypeScript
    ├── vite.config.ts            # ⚡ Config Vite
    ├── tailwind.config.js        # 🎨 Config Tailwind
    ├── postcss.config.js         # 📝 Config PostCSS
    ├── index.html                # 📄 HTML principal
    └── src/
        ├── App.tsx               # ⚛️ Componente principal
        ├── index.tsx             # 🚀 Punto de entrada
        └── index.css             # 🎨 Estilos
```

---

## 🔧 **PASO A PASO: ORGANIZAR REPOSITORIO**

### **PASO 1: Crear Estructura de Directorios**

```bash
# En tu repositorio local, ejecuta:
mkdir -p backend/src backend/prisma
mkdir -p frontend/src
```

### **PASO 2: Copiar Archivos a su Ubicación Final**

#### **A. Archivos Raíz (ya están listos)**
Los siguientes archivos ya están en su ubicación correcta:
- ✅ `docker-compose.yml`
- ✅ `.env.example`
- ✅ `.gitignore`

#### **B. Organizar Backend**
```bash
# Copiar archivos backend
cp backend_Dockerfile backend/Dockerfile
cp backend_package.json backend/package.json
cp backend_tsconfig.json backend/tsconfig.json
cp backend_server.ts backend/src/server.ts
cp prisma_schema.prisma backend/prisma/schema.prisma
```

#### **C. Organizar Frontend**
```bash
# Copiar archivos de configuración frontend
cp frontend_Dockerfile frontend/Dockerfile
cp frontend_nginx.conf frontend/nginx.conf
cp frontend_package.json frontend/package.json
cp frontend_tsconfig.json frontend/tsconfig.json
cp frontend_vite.config.ts frontend/vite.config.ts
cp frontend_tailwind.config.js frontend/tailwind.config.js
cp frontend_postcss.config.js frontend/postcss.config.js
cp frontend_index.html frontend/index.html

# Copiar archivos de código fuente frontend
cp frontend_App.tsx frontend/src/App.tsx
cp frontend_index.tsx frontend/src/index.tsx
cp frontend_index.css frontend/src/index.css
```

### **PASO 3: Verificar Estructura**

```bash
# Verificar que todos los archivos estén en su lugar
ls -la
ls -la backend/
ls -la backend/src/
ls -la backend/prisma/
ls -la frontend/
ls -la frontend/src/
```

**Deberías ver:**
```
✅ docker-compose.yml
✅ .env.example
✅ .gitignore
✅ backend/Dockerfile
✅ backend/package.json
✅ backend/src/server.ts
✅ backend/prisma/schema.prisma
✅ frontend/Dockerfile
✅ frontend/package.json
✅ frontend/src/App.tsx
✅ frontend/src/index.tsx
```

---

## 📤 **SUBIR A GITHUB**

### **PASO 4: Commit y Push**

```bash
# Agregar todos los archivos
git add .

# Verificar qué se va a subir
git status

# Hacer commit
git commit -m "feat: Add complete structure for Coolify deployment

- Add Docker Compose configuration
- Add backend with TypeScript + Prisma
- Add frontend with React + Tailwind
- Add all required Dockerfiles and configs
- Ready for production deployment"

# Subir a GitHub
git push origin main
```

---

## 🚀 **CONFIGURAR EN COOLIFY**

### **PASO 5: Crear Proyecto en Coolify**

1. **Acceder a Coolify Dashboard**
   - Ir a tu instancia de Coolify
   - Login con tu cuenta

2. **Crear Nuevo Proyecto**
   - Click en "New Project"
   - Seleccionar "Docker Compose"
   - Conectar tu repositorio de GitHub

3. **Configurar Repositorio**
   - Repository: `tu-usuario/tu-repositorio`
   - Branch: `main`
   - Docker Compose file: `docker-compose.yml`

### **PASO 6: Configurar Variables de Entorno**

En Coolify, agregar estas variables de entorno:

```env
# Database Configuration (OBLIGATORIO)
POSTGRES_PASSWORD=tu_password_postgres_muy_seguro_minimo_32_caracteres

# Redis Configuration (OBLIGATORIO)
REDIS_PASSWORD=tu_password_redis_muy_seguro_minimo_32_caracteres

# JWT Configuration (OBLIGATORIO)
JWT_SECRET=tu_jwt_secret_aleatorio_minimo_32_caracteres_muy_seguro

# WhatsApp API Configuration (OBLIGATORIO)
WHATSAPP_VERIFY_TOKEN=tu_webhook_verify_token_unico_para_facebook
WHATSAPP_APP_SECRET=tu_whatsapp_app_secret_desde_facebook_developers

# URLs (Coolify los configurará automáticamente)
BACKEND_URL=https://tu-backend-generado.orquestra.xyz
FRONTEND_URL=https://tu-frontend-generado.orquestra.xyz

# Optional (valores por defecto están bien)
NODE_ENV=production
LOG_LEVEL=info
```

### **PASO 7: Deploy**

1. **Guardar Variables de Entorno**
   - Click "Save Environment Variables"

2. **Iniciar Deployment**
   - Click "Deploy"
   - Coolify empezará a construir las imágenes

3. **Monitorear el Build**
   - Ver logs en tiempo real
   - Esperar que todos los servicios estén "healthy"

---

## 🔍 **VERIFICAR DEPLOYMENT**

### **PASO 8: Comprobar que Todo Funciona**

1. **Verificar Frontend**
   - Ir a tu URL de frontend generada por Coolify
   - Deberías ver la página de WhatsApp CRM
   - Verificar que muestre "Backend Status: Connected"

2. **Verificar Backend API**
   - Ir a `https://tu-backend-url.orquestra.xyz/api/health`
   - Deberías ver JSON con `"success": true`

3. **Verificar Base de Datos**
   - En el frontend, el status de Database debe mostrar "Connected"

4. **Verificar Logs**
   - En Coolify dashboard, revisar logs de cada servicio
   - No debe haber errores críticos

---

## ⚙️ **GENERAR PASSWORDS SEGUROS**

### **Comandos para Generar Passwords**

```bash
# Generar password para PostgreSQL (32 caracteres)
openssl rand -base64 32

# Generar password para Redis (32 caracteres)
openssl rand -base64 32

# Generar JWT secret (64 caracteres)
openssl rand -base64 64

# Generar token para WhatsApp webhook
openssl rand -base64 32
```

**O usa generadores online:**
- https://www.random.org/passwords/
- https://passwordsgenerator.net/

---

## 🎯 **CONFIGURAR WHATSAPP BUSINESS API**

### **PASO 9: Configurar Facebook Developers**

1. **Crear App en Facebook Developers**
   - Ir a https://developers.facebook.com/
   - "Create App" → "Business"

2. **Agregar WhatsApp Business Product**
   - En tu app, "Add Product" → "WhatsApp Business"

3. **Configurar Webhook**
   - Webhook URL: `https://tu-backend-url.orquestra.xyz/api/webhooks/whatsapp`
   - Verify Token: (el valor que pusiste en `WHATSAPP_VERIFY_TOKEN`)

4. **Obtener Tokens**
   - **Access Token**: Copiar a variables de entorno
   - **App Secret**: Copiar a `WHATSAPP_APP_SECRET`
   - **Phone Number ID**: Necesario para la configuración

---

## 🚨 **TROUBLESHOOTING COMÚN**

### **Error: "path not found"**
- ✅ **SOLUCIONADO**: Estructura correcta creada

### **Error: "Dockerfile not found"**
- ✅ **SOLUCIONADO**: Dockerfiles en ubicaciones correctas

### **Error: Build failed**
```bash
# Verificar que todos los archivos existen
ls backend/Dockerfile frontend/Dockerfile docker-compose.yml

# Si falta alguno, copiarlo manualmente
cp archivo_origen ubicacion_destino
```

### **Error: Variables de entorno**
- Verificar que todas las variables OBLIGATORIAS estén configuradas
- Passwords deben tener mínimo 32 caracteres
- No usar caracteres especiales en passwords

### **Error: Database connection**
- Esperar 1-2 minutos para que PostgreSQL esté listo
- Verificar que `POSTGRES_PASSWORD` esté configurado

---

## 📊 **MONITOREO Y MANTENIMIENTO**

### **Health Checks Incluidos**
- **Backend**: `GET /api/health`
- **Frontend**: `GET /health`
- **Database**: Automático via Prisma
- **Redis**: Automático via Docker

### **Logs Importantes**
```bash
# En Coolify, revisar logs de:
- backend: Errores de API
- frontend: Errores de build
- postgres: Errores de DB
- redis: Errores de cache
```

---

## 🎉 **¡DEPLOYMENT COMPLETADO!**

### **Si Todo Salió Bien, Tendrás:**
- ✅ **Frontend funcionando** en tu URL de Coolify
- ✅ **Backend API respondiendo** en `/api/health`
- ✅ **Base de datos PostgreSQL** conectada
- ✅ **Redis cache** funcionando
- ✅ **Socket.io** listo para tiempo real
- ✅ **Estructura multi-tenant** configurada

### **URLs de tu Sistema:**
- **Frontend**: https://tu-frontend.orquestra.xyz
- **Backend API**: https://tu-backend.orquestra.xyz/api
- **Health Check**: https://tu-backend.orquestra.xyz/api/health

---

## 🔜 **PRÓXIMOS PASOS**

1. **Configurar WhatsApp Business API** con los tokens reales
2. **Crear primer tenant** via API
3. **Configurar usuarios** y roles
4. **Conectar primera cuenta de WhatsApp Business**
5. **Empezar a usar el CRM** para tus clientes

---

## 📞 **SOPORTE**

Si tienes problemas:
1. **Verificar logs** en Coolify dashboard
2. **Revisar variables** de entorno
3. **Comprobar URLs** generadas por Coolify
4. **Verificar estructura** de archivos en GitHub

**¡Tu WhatsApp CRM Multi-Tenant está listo para producción!** 🚀💼

---

### **RESUMEN DE COMANDOS COMPLETOS**

```bash
# 1. Crear estructura
mkdir -p backend/src backend/prisma frontend/src

# 2. Organizar archivos backend  
cp backend_Dockerfile backend/Dockerfile
cp backend_package.json backend/package.json
cp backend_tsconfig.json backend/tsconfig.json
cp backend_server.ts backend/src/server.ts
cp prisma_schema.prisma backend/prisma/schema.prisma

# 3. Organizar archivos frontend
cp frontend_Dockerfile frontend/Dockerfile
cp frontend_nginx.conf frontend/nginx.conf
cp frontend_package.json frontend/package.json
cp frontend_tsconfig.json frontend/tsconfig.json
cp frontend_vite.config.ts frontend/vite.config.ts
cp frontend_tailwind.config.js frontend/tailwind.config.js
cp frontend_postcss.config.js frontend/postcss.config.js
cp frontend_index.html frontend/index.html
cp frontend_App.tsx frontend/src/App.tsx
cp frontend_index.tsx frontend/src/index.tsx
cp frontend_index.css frontend/src/index.css

# 4. Subir a GitHub
git add .
git commit -m "feat: Complete Coolify deployment structure"
git push origin main

# 5. Configurar en Coolify con las variables de entorno
# 6. ¡Deploy exitoso! 🎉
```