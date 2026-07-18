# 🎬 React-Based Movie Rating Web Application

A modern, responsive web application built with React and Vite that allows users to browse movies, rate them, and manage their personal movie collections.

## ✨ Features

- **Browse Movies** - Discover a wide selection of movies with detailed information
- **Rate Movies** - Share your ratings and reviews for movies you've watched
- **Search & Filter** - Find movies by title, genre, year, and rating
- **User Collections** - Create and manage personal movie lists and watchlists
- **Responsive Design** - Fully optimized for desktop, tablet, and mobile devices
- **Fast Performance** - Built with Vite for lightning-fast development and production builds

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher)
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/dishamittalnitb/React-Based-Movie-Rating-Web-Application.git
   cd React-Based-Movie-Rating-Web-Application
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will open at `http://localhost:5173` with Hot Module Replacement (HMR) enabled.

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
├── src/
│   ├── components/      # Reusable React components
│   ├── pages/          # Page components
│   ├── styles/         # CSS/SCSS files
│   ├── App.jsx         # Main application component
│   └── main.jsx        # Application entry point
├── public/             # Static assets
├── package.json        # Project dependencies and scripts
├── vite.config.js      # Vite configuration
└── README.md           # This file
```

## 🛠 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **JavaScript/JSX** - Programming language
- **CSS** - Styling (with optional SCSS support)
- **ESLint** - Code quality and linting

## 🔧 Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## 🎨 Development

### React Fast Refresh

This project uses **Vite's Fast Refresh** for an instant feedback development experience. Choose between:

- **[@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react)** - Uses Babel (default)
- **[@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc)** - Uses SWC for faster builds

### ESLint Configuration

For production applications, we recommend enabling **TypeScript** with type-aware lint rules. See the [Vite TypeScript template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for more details.

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Vite React Plugin](https://github.com/vitejs/vite-plugin-react)

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 👤 Author

Created by [dishamittalnitb](https://github.com/dishamittalnitb)

## 📧 Contact

For questions or suggestions, feel free to open an issue on the repository.

---

**Happy coding! 🎉**
