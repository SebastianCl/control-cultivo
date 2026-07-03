# 🌿 Mi Cultivo - Control y Seguimiento de Cultivo Casero

Una aplicación web moderna y elegante diseñada para llevar el control y seguimiento detallado de plantas y sus eventos de cultivo (riego, fertilización, poda, trasplante, cosecha, etc.).

---

## ✨ Características Principales

*   📊 **Dashboard de Resumen:** Visualiza de un vistazo la cantidad de plantas activas, los eventos registrados en la última semana y un historial con la actividad reciente.
*   🌱 **Gestión de Plantas:**
    *   Registro de nuevas plantas (nombre, variedad, fecha de plantación, estado y notas).
    *   Edición de información y estado de las plantas (Activa / Finalizada).
    *   Eliminación de plantas con borrado en cascada de sus eventos asociados.
*   📅 **Diario de Eventos (Bitácora):**
    *   Registro de eventos específicos con fecha y hora.
    *   Soporte para 11 tipos de eventos: Riego, Fertilización, Cambio de maceta, Poda, Tratamiento, Cambio de estado, Observación, Problema, Crecimiento, Floración y Cosecha.
    *   Asociación de imágenes a cada evento con visor interactivo (Lightbox).
*   🎨 **Apariencia Visual Premium:**
    *   Diseño responsivo y moderno basado en Tailwind CSS v4.
    *   Soporte nativo para modo claro y oscuro con transiciones suaves.
    *   Tipografía premium (*Outfit*) y micro-animaciones en tarjetas e iconos.

---

## 🛠️ Tecnologías Utilizadas

*   **Framework:** [Next.js 16 (App Router)](https://nextjs.org/)
*   **Biblioteca Principal:** [React 19](https://react.dev/)
*   **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/)
*   **Base de Datos & ORM:** [Prisma v7](https://www.prisma.io/) + [LibSQL Client](https://github.com/tursodatabase/libsql-client-ts) (SQLite)
*   **Iconos:** [Lucide React](https://lucide.dev/)
*   **Componentes de UI:** Componentes personalizados basados en [Radix UI / Base UI / Shadcn UI](https://shadcn.dev/)
*   **Formatos de Fecha:** [date-fns](https://date-fns.org/) (localizado en español)
*   **Lenguaje:** [TypeScript](https://www.typescriptlang.org/)

---

## ⚙️ Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:
*   [Node.js](https://nodejs.org/) (versión 18 o superior recomendada)
*   `npm` (instalado automáticamente con Node.js)

---

## 🚀 Instalación y Configuración

Sigue estos pasos para ejecutar el proyecto de forma local:

### 1. Clonar el repositorio e instalar dependencias
```bash
npm install
```

### 2. Configurar las variables de entorno
Crea un archivo `.env` en la raíz del proyecto (si no existe) y define la URL de la base de datos SQLite:
```env
DATABASE_URL="file:./prisma/dev.db"
```

### 3. Configurar la base de datos con Prisma
Ejecuta los siguientes comandos para generar el cliente de Prisma y preparar la base de datos local:
```bash
# Generar el cliente de Prisma en la ubicación personalizada (src/generated/prisma)
npx prisma generate

# Empujar el esquema de la base de datos a dev.db (SQLite)
npx prisma db push
```

### 4. Iniciar el servidor de desarrollo
```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación en funcionamiento.

---

## 📂 Estructura del Proyecto

*   `prisma/`: Contiene el esquema de la base de datos (`schema.prisma`) y el archivo de base de datos SQLite local (`dev.db`).
*   `src/app/`: Rutas de la aplicación bajo el paradigma App Router de Next.js.
    *   `src/app/page.tsx`: Dashboard principal.
    *   `src/app/plants/`: Listado de plantas y creación.
    *   `src/app/plants/[id]/`: Detalle, edición y gestión de eventos de una planta.
*   `src/components/`: Componentes React compartidos.
    *   `src/components/ui/`: Componentes básicos de interfaz de usuario.
*   `src/lib/`: Funciones de utilidad, cliente de base de datos y constantes del sistema.

---

## 💾 Esquema de Base de Datos

La aplicación utiliza tres entidades principales:

1.  **Plant (Planta):**
    *   `id`: Identificador único (CUID).
    *   `name`: Nombre de la planta (ej: "Tomate Cherry").
    *   `variety`: Variedad de la planta (opcional).
    *   `plantedAt`: Fecha y hora de plantación.
    *   `status`: Estado de la planta (`active` | `finished`).
    *   `notes`: Notas o comentarios adicionales (opcional).
2.  **Event (Evento):**
    *   `id`: Identificador único (CUID).
    *   `plantId`: Relación con la planta asociada.
    *   `type`: Tipo de evento (`WATERING`, `FERTILIZING`, `REPOTTING`, `PRUNING`, `TREATMENT`, `STATE_CHANGE`, `OBSERVATION`, `PROBLEM`, `GROWTH`, `FLOWERING`, `HARVEST`).
    *   `description`: Descripción detallada del evento (opcional).
    *   `occurredAt`: Fecha y hora en que ocurrió el evento.
3.  **EventImage (Imagen de Evento):**
    *   `id`: Identificador único (CUID).
    *   `eventId`: Relación con el evento al que pertenece la imagen.
    *   `filename`: Nombre del archivo de imagen.
    *   `path`: Ruta del archivo guardado.
