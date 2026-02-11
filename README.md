<div align="center">

# 🎨 QR Studio

### Generador Profesional de Códigos QR

*Diseño moderno · Modo oscuro/claro · Sin dependencias pesadas*

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)

[✨ Demo en Vivo](#) · [📖 Documentación](#características) · [🐛 Reportar Bug](https://github.com/yelsen-gonzales/convertidor_qr/issues)

</div>

---

## 🌓 Temas Adaptativos

<table>
<tr>
<td width="50%">

### ☀️ Modo Claro
<img src="img/modo_claro.png" alt="Modo Claro" />

</td>
<td width="50%">

### 🌙 Modo Oscuro
<img src="img/modo_oscuro.png" alt="Modo Oscuro" />

</td>
</tr>
</table>

---

## ✨ Características

<div align="center">

| 🎯 Funcionalidad | 📝 Descripción |
|:---:|:---|
| **🔄 6 Tipos de QR** | Texto, URL, Email, Teléfono, WiFi, vCard |
| **🎨 Personalización Total** | Colores, tamaño (128-512px), nivel de corrección |
| **💾 Exportación Múltiple** | PNG de alta calidad, SVG vectorial, Copiar al portapapeles |
| **📜 Historial Inteligente** | Últimos 8 códigos generados con persistencia |
| **🌗 Tema Dual** | Modo claro/oscuro con transición suave |
| **📱 100% Responsive** | Diseño adaptable a móviles, tablets y desktop |
| **⚡ Sin Backend** | Funciona completamente en el navegador |
| **🎯 Iconografía Moderna** | [Remix Icon](https://remixicon.com/) - 2800+ iconos |

</div>

---

## 🚀 Inicio Rápido

### 📦 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/yelsen-gonzales/convertidor_qr.git

# Navegar al directorio
cd convertidor_qr

# Abrir con Live Server (VS Code) o cualquier servidor local
# O simplemente abrir index.html en tu navegador
```

### 🏗️ Estructura del Proyecto

```
convertidor_qr/
├── 📄 index.html          # Punto de entrada
├── 📁 css/
│   ├── variables.css      # Design tokens (colores, espaciados)
│   ├── base.css           # Reset y estilos globales
│   ├── components.css     # Componentes UI
│   └── layout.css         # Grid y estructura
├── 📁 js/
│   ├── theme.js           # Gestor de tema claro/oscuro
│   ├── qr-engine.js       # Motor de generación QR
│   ├── ui.js              # Helpers de interfaz
│   └── app.js             # Controlador principal
└── 📁 img/
    ├── modo_claro.png     # Screenshot modo claro
    └── modo_oscuro.png    # Screenshot modo oscuro
```

---

## 🎨 Paleta de Colores

<div align="center">

### Modo Claro
```css
--accent: #5b5fc7        /* Indigo principal */
--bg: #f5f5f7            /* Fondo general */
--surface: #ffffff       /* Tarjetas */
--text-1: #1a1a2e        /* Texto primario */
```

### Modo Oscuro
```css
--accent: #7b7fef        /* Indigo brillante */
--bg: #0e0e14            /* Fondo general */
--surface: #18181f       /* Tarjetas */
--text-1: #e8e8f0        /* Texto primario */
```

</div>

---

## 💻 Uso

### 1️⃣ Selecciona el tipo de contenido

Elige entre **Texto**, **URL**, **Email**, **Teléfono**, **WiFi** o **vCard**.

### 2️⃣ Ingresa los datos

Completa los campos dinámicos según el tipo seleccionado.

### 3️⃣ Personaliza (opcional)

- **Tamaño**: 128px - 512px
- **Colores**: Patrón y fondo personalizables
- **Corrección de errores**: L (7%), M (15%), Q (25%), H (30%)

### 4️⃣ Genera y descarga

Presiona **"Generar Código QR"** o **Enter** en cualquier campo.

---

## 🛠️ Tecnologías

<div align="center">

| Tecnología | Uso |
|:---:|:---|
| **HTML5** | Estructura semántica |
| **CSS3** | Diseño moderno con variables CSS |
| **Vanilla JavaScript** | Lógica sin frameworks |
| **qrcodejs** | Librería de generación QR |
| **Remix Icon** | Sistema de iconos SVG |
| **Google Fonts (Inter)** | Tipografía profesional |

</div>

---

## 🎯 Características Técnicas

### 🔧 Arquitectura Modular

- **Separación de responsabilidades**: CSS y JS organizados por función
- **Design tokens**: Variables CSS para fácil personalización
- **Sin dependencias pesadas**: Solo 2 librerías externas (QR + iconos)

### ⚡ Rendimiento

- **Carga rápida**: < 50KB de código propio
- **Sin lag**: Eliminadas animaciones pesadas y glassmorphism
- **Transiciones suaves**: 200ms ease en todos los elementos

### 🎨 Diseño

- **Mobile-first**: Responsive desde 320px
- **Accesibilidad**: Etiquetas ARIA, contraste WCAG AA
- **UX optimizada**: Feedback visual en todas las acciones

---

## 📸 Capturas de Pantalla

<details>
<summary>🖼️ Ver más capturas</summary>

### Tipos de Contenido
![Tipos de QR](img/modo_claro.png)

### Personalización
![Personalización](img/modo_oscuro.png)

### Historial
![Historial](img/modo_claro.png)

</details>

---

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: nueva característica'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

---

## 👨‍💻 Autor

**Yelsen Gonzales Huaromo**

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/yelsen-gonzales)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/yelsen-gonzales)

---

<div align="center">

### ⭐ Si te gustó este proyecto, dale una estrella

**Hecho con ❤️ y mucho ☕**

</div>
