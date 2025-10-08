# 💱 Conversor de Monedas

Un conversor de monedas moderno y elegante desarrollado con **React**, **Vite** y **CSS personalizado**. Convierte entre las principales monedas de América Latina.

![Conversor de Monedas](https://img.shields.io/badge/React-18-blue) ![Vite](https://img.shields.io/badge/Vite-4.5-yellow) ![License](https://img.shields.io/badge/License-MIT-green)

## 🌟 Características

- **💰 Conversión entre 4 monedas:**
  - 🇦🇷 Peso Argentino (ARS)
  - 🇺🇸 Dólar Estadounidense (USD)
  - 🇧🇷 Real Brasileño (BRL)
  - 🇧🇴 Peso Boliviano (BOB)

- **🎨 Diseño moderno:**
  - Interfaz elegante con gradientes
  - Animaciones suaves
  - Totalmente responsive
  - Dark/Light theme compatible

- **⚡ Funcionalidades:**
  - Intercambio rápido de monedas (botón swap)
  - Formato de números con separadores
  - Mostrar tasa de cambio actual
  - Validación de entrada
  - Símbolos de moneda apropiados

## 🚀 Tecnologías

- **React 18** - Biblioteca de UI
- **Vite** - Build tool y dev server
- **CSS3** - Estilos personalizados con variables CSS
- **JavaScript ES6+** - Lógica de la aplicación

## 📦 Instalación

1. **Clona el repositorio:**
   ```bash
   git clone https://github.com/feromeragg-stack/conversor-monedas.git
   cd conversor-monedas
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Inicia el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

4. **Abre tu navegador en:**
   ```
   http://localhost:5173
   ```

## 🛠️ Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Vista previa de la build de producción
- `npm run lint` - Ejecuta el linter (si está configurado)

## 📁 Estructura del Proyecto

```
conversor-monedas/
├── public/
│   └── vite.svg
├── src/
│   ├── App.jsx          # Componente principal
│   ├── App.css          # Estilos personalizados
│   └── main.jsx         # Punto de entrada
├── index.html           # Template HTML
├── package.json         # Dependencias y scripts
├── vite.config.js       # Configuración de Vite
└── README.md           # Este archivo
```

## 💡 Uso

1. **Ingresa el monto** que deseas convertir
2. **Selecciona la moneda de origen** en el primer dropdown
3. **Selecciona la moneda de destino** en el segundo dropdown
4. **Haz clic en "Convertir Moneda"** o usa Enter
5. **Usa el botón 🔄** para intercambiar las monedas rápidamente

## 🎯 Características Técnicas

- **Responsive Design** - Funciona en desktop, tablet y móvil
- **Accesibilidad** - Labels apropiados y navegación por teclado
- **Performance** - Optimizado con Vite para carga rápida
- **Validación** - Manejo de errores y entrada inválida
- **UX/UI Moderno** - Diseño intuitivo y atractivo

## 📈 Tasas de Cambio

Las tasas de cambio están hardcodeadas en el archivo `App.jsx` para fines demostrativos. En una aplicación real, estas deberían obtenerse de una API de tasas de cambio como:

- [ExchangeRate-API](https://exchangerate-api.com/)
- [Fixer.io](https://fixer.io/)
- [CurrencyAPI](https://currencyapi.com/)

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si quieres mejorar este proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**feromeragg-stack**

- GitHub: [@feromeragg-stack](https://github.com/feromeragg-stack)
- Email: tu-email@ejemplo.com

## 🙏 Agradecimientos

- [React](https://reactjs.org/) por la excelente biblioteca
- [Vite](https://vitejs.dev/) por el increíble build tool
- [Heroicons](https://heroicons.com/) por los iconos (si se usan)

---

⭐ **¡Dale una estrella si te gustó este proyecto!** ⭐