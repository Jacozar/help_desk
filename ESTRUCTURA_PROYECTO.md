# Estructura del Proyecto - Gestor de Incidencias

## 📁 Estructura de Carpetas y Archivos

```
gestor-incidencias-app/
│
├── 📄 angular.json                    # Configuración de Angular CLI
├── 📄 db.json                         # Base de datos JSON (json-server)
├── 📄 package.json                    # Dependencias del proyecto
├── 📄 README.md                       # Documentación del proyecto
├── 📄 server.js                       # Servidor personalizado
├── 📄 tsconfig.json                   # Configuración TypeScript principal
├── 📄 tsconfig.app.json              # Configuración TypeScript para la app
├── 📄 tsconfig.spec.json             # Configuración TypeScript para tests
│
├── 📁 public/                         # Archivos públicos estáticos
│
└── 📁 src/                            # Código fuente principal
    │
    ├── 📄 index.html                  # HTML principal
    ├── 📄 main.ts                     # Punto de entrada de la aplicación
    ├── 📄 styles.css                  # Estilos globales
    │
    └── 📁 app/                        # Módulo principal de la aplicación
        │
        ├── 📄 app.config.ts           # Configuración de la aplicación
        ├── 📄 app.css                 # Estilos del componente raíz
        ├── 📄 app.html                # Template del componente raíz
        ├── 📄 app.ts                  # Componente raíz
        ├── 📄 app.routes.ts           # Configuración de rutas
        │
        ├── 📁 components/             # Componentes de la aplicación
        │   │
        │   ├── 📁 asign-resolutor/    # Asignar resolutor a incidencia
        │   │   ├── asign-resolutor.css
        │   │   ├── asign-resolutor.html
        │   │   └── asign-resolutor.ts
        │   │
        │   ├── 📁 create-incident/    # Crear nueva incidencia
        │   │   ├── create-incident.css
        │   │   ├── create-incident.html
        │   │   └── create-incident.ts
        │   │
        │   ├── 📁 dashboard/          # Panel de control/Dashboard
        │   │   ├── dashboard.css
        │   │   ├── dashboard.html
        │   │   └── dashboard.ts
        │   │
        │   ├── 📁 detail-incidents/   # Detalle de incidencia (PADRE)
        │   │   ├── detail-incidents.css
        │   │   ├── detail-incidents.html
        │   │   └── detail-incidents.ts
        │   │
        │   ├── 📁 dispatcher/         # Opciones del gestor/dispatcher
        │   │   ├── dispatcher.css
        │   │   ├── dispatcher.html
        │   │   └── dispatcher.ts
        │   │
        │   ├── 📁 header/             # Cabecera de la aplicación
        │   │   ├── header.css
        │   │   ├── header.html
        │   │   └── header.ts
        │   │
        │   ├── 📁 list-incidents/     # Listado de incidencias
        │   │   ├── list-incidents.css
        │   │   ├── list-incidents.html
        │   │   └── list-incidents.ts
        │   │
        │   ├── 📁 log-incidents/      # Histórico de incidencias (HIJO)
        │   │   ├── log-incidents.css
        │   │   ├── log-incidents.html
        │   │   └── log-incidents.ts
        │   │
        │   ├── 📁 login/              # Inicio de sesión
        │   │   ├── login.css
        │   │   ├── login.html
        │   │   └── login.ts
        │   │
        │   ├── 📁 new-comments/       # Añadir comentarios (HIJO)
        │   │   ├── new-comments.css
        │   │   ├── new-comments.html
        │   │   └── new-comments.ts
        │   │
        │   └── 📁 resolve-incidents/  # Resolver incidencias
        │       ├── resolve-incidents.css
        │       ├── resolve-incidents.html
        │       └── resolve-incidents.ts
        │
        ├── 📁 guards/                 # Guards de protección de rutas
        │   └── 📄 auth-guard.ts       # Guard de autenticación
        │
        ├── 📁 interpectors/           # Interceptores HTTP
        │   └── 📄 auth-interceptor.ts # Interceptor de autenticación
        │
        ├── 📁 models/                 # Modelos de datos (Interfaces)
        │   ├── 📄 customer.ts         # Modelo de cliente
        │   ├── 📄 incident-log.ts     # Modelo de log de incidencia
        │   ├── 📄 incident.ts         # Modelo de incidencia
        │   └── 📄 user.ts             # Modelo de usuario
        │
        └── 📁 services/               # Servicios de la aplicación
            ├── 📄 auth-services.ts         # Servicio de autenticación
            ├── 📄 commun-services.ts       # Servicio centralizado de estado
            ├── 📄 customers_services.ts    # Servicio de clientes
            ├── 📄 incidents-services.ts    # Servicio de incidencias
            └── 📄 user-services.ts         # Servicio de usuarios
```

## 📊 Descripción de Módulos Principales

### **Componentes**

| Componente | Descripción | Tipo |
|------------|-------------|------|
| `asign-resolutor` | Asigna un técnico resolutor a una incidencia | Formulario |
| `create-incident` | Crea nuevas incidencias | Formulario |
| `dashboard` | Panel principal con estadísticas | Vista |
| `detail-incidents` | Muestra detalle completo de una incidencia | Padre |
| `dispatcher` | Gestiona prioridad y estado de incidencias | Formulario |
| `header` | Cabecera con navegación | Navegación |
| `list-incidents` | Lista todas las incidencias con filtros | Vista |
| `log-incidents` | Muestra histórico de cambios | Hijo (tabla) |
| `login` | Autenticación de usuarios | Formulario |
| `new-comments` | Añade comentarios a incidencias | Hijo (formulario) |
| `resolve-incidents` | Resuelve incidencias asignadas | Formulario |

### **Servicios**

| Servicio | Responsabilidad |
|----------|----------------|
| `auth-services` | Autenticación, login, gestión de tokens |
| `commun-services` | Estado centralizado, signals, métodos compartidos |
| `customers_services` | CRUD de clientes |
| `incidents-services` | CRUD de incidencias y logs |
| `user-services` | CRUD de usuarios |

### **Models (Interfaces)**

| Modelo | Campos Principales |
|--------|-------------------|
| `Incident` | id, title, descriptiont, status, priority, category |
| `IncidentLog` | id, incident_id, comments, id_user_comment, date_time |
| `Customer` | id, full_name, telephone, email |
| `User` | id, email, password, role |

### **Guards & Interceptors**

- **auth-guard**: Protege rutas que requieren autenticación
- **auth-interceptor**: Añade token JWT a peticiones HTTP

## 🔄 Flujo de Datos

```
Componente → Service → HTTP → Backend (db.json)
    ↓           ↓
  Signal    Observable
    ↓           ↓
 Template ← Subscription
```

## 📌 Notas Importantes

- **Signals**: Usado para gestión reactiva del estado
- **Standalone Components**: No usa NgModules
- **Reactive Forms**: Para todos los formularios
- **Parent-Child**: `detail-incidents` es padre de `log-incidents` y `new-comments`
- **Backend**: json-server con autenticación (db.json)

---

**Generado el**: 9 de diciembre de 2025
