# VenDev - Sistema de Gestión de Ventas por WhatsApp

## 🚀 Sistema Completo para Gestión de Negocios

VenDev es una plataforma SaaS completa para que pequeños y medianos negocios gestionen sus ventas por WhatsApp de manera profesional. Ideal para comerciantes de Gamarra, Perú.

---

## ✅ FUNCIONALIDADES IMPLEMENTADAS

### 🔐 Sistema de Autenticación
- Registro de nuevos negocios
- Login con email y contraseña
- Sesiones con tokens (7 días de duración)
- Logout seguro

### 🏪 Multi-Tenancy (Aislamiento de datos)
- Cada negocio tiene sus propios datos
- Los usuarios solo ven datos de SU negocio
- Protección contra acceso cruzado

### 👥 Sistema de Usuarios
- Roles: ADMIN, VENDEDOR, SUPERVISOR
- Permisos configurables por usuario
- Múltiples usuarios por negocio

### 📦 Gestión de Productos
- Crear, editar y eliminar productos
- Subida de imágenes
- Stock y ventas automáticas
- Búsqueda de productos

### 👤 Gestión de Clientes
- Crear, editar y eliminar clientes
- Estados: NUEVO, ACTIVO, INACTIVO, VIP
- Historial de pedidos por cliente
- Búsqueda de clientes

### 🛒 Gestión de Pedidos
- Crear pedidos con múltiples productos
- Cálculo automático de total
- Estados: PENDIENTE → CONFIRMADO → PAGADO → ENVIADO → ENTREGADO
- Código de verificación único (VEN-XXXXXX)
- Restauración de stock en cancelaciones

### 📊 Dashboard
- Estadísticas en tiempo real
- Productos populares
- Clientes recientes
- Ventas del mes

### 🌐 Catálogo Público
- 4 plantillas: Moderno, Clásico, Minimal, Elegante
- Personalización de colores
- Integración con WhatsApp
- Búsqueda de productos

### 💳 Verificación de Pagos
- Soporte para Yape y Plin
- Códigos de verificación únicos
- Confirmación de pagos

---

## 🧪 CREDENCIALES DE DEMO

| Campo | Valor |
|-------|-------|
| Email | demo@vendev.pe |
| Password | demo123 |
| Negocio | Tienda Demo Gamarra |
| Productos | 4 precargados |
| Clientes | 3 precargados |

---

## 🛠️ TECNOLOGÍAS

- **Framework**: Next.js 16 (App Router)
- **Lenguaje**: TypeScript
- **Base de Datos**: Prisma ORM (SQLite/PostgreSQL)
- **UI**: Tailwind CSS + shadcn/ui
- **Iconos**: Lucide React

---

## 📦 INSTALACIÓN LOCAL

```bash
# Clonar repositorio
git clone https://github.com/TU_USUARIO/vendev.git
cd vendev

# Instalar dependencias
bun install

# Configurar base de datos
bun run db:push

# Iniciar servidor
bun run dev
```

---

## 🚀 DESPLIEGUE EN VERCEL

### Paso 1: Preparar Supabase (PostgreSQL)

1. Ve a [supabase.com](https://supabase.com) y crea un proyecto
2. Ve a Settings → Database → Connection string
3. Copia la URI de conexión

### Paso 2: Actualizar Prisma para PostgreSQL

Edita `prisma/schema.prisma`:

```prisma
// Comentar SQLite y descomentar PostgreSQL
datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}
```

### Paso 3: Configurar Variables de Entorno en Vercel

```
DATABASE_URL=postgresql://postgres:PASSWORD@db.xxxxx.supabase.co:5432/postgres
DIRECT_URL=postgresql://postgres:PASSWORD@db.xxxxx.supabase.co:5432/postgres
```

### Paso 4: Desplegar

```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel
```

O simplemente conecta tu repositorio de GitHub a Vercel.

---

## 🔒 SEGURIDAD IMPLEMENTADA

| Aspecto | Implementación |
|---------|---------------|
| Contraseñas | Bcrypt hash |
| Sesiones | Token único + expiración 7 días |
| Aislamiento | negocioId en todas las queries |
| Validación | Frontend + Backend |
| Autorización | Token en cada petición |

---

## 💰 MODELO DE NEGOCIO

| Plan | Precio | Usuarios | Características |
|------|--------|----------|-----------------|
| **FREE** | S/ 0 | 1 | Dashboard, productos, clientes |
| **PRO** | S/ 29.90/mes | 3 | + Pedidos, estadísticas |
| **BUSINESS** | S/ 79.90/mes | 10 | + Reportes, exportar, API |

---

## 📁 ESTRUCTURA DEL PROYECTO

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── dashboard/page.tsx    # Dashboard principal
│   ├── (auth)/
│   │   ├── login/page.tsx    # Login
│   │   └── registro/page.tsx # Registro
│   ├── t/[slug]/page.tsx     # Catálogo público (4 plantillas)
│   └── api/                  # API Routes (18+ endpoints)
├── components/
│   ├── modals/               # Modales (Producto, Cliente, Pedido)
│   ├── whatsapp/             # Vista de WhatsApp
│   ├── pago/                 # QR y verificación de pagos
│   └── ui/                   # Componentes shadcn/ui
├── contexts/
│   └── AuthContext.tsx       # Contexto de autenticación
├── lib/
│   └── db.ts                 # Cliente Prisma
└── prisma/
    └── schema.prisma         # Schema de base de datos
```

---

## 📞 SOPORTE

Para cualquier problema:
- Revisa los logs: `tail -f dev.log`
- Verifica la base de datos: `npx prisma studio`
- Revisa el código en: `/src/app/`

---

## 📄 LICENCIA

MIT License - Libre para uso comercial y personal.
