This is a Vue-based content management system (CMS) frontend project that provides an admin interface and related functional modules. Below is a description of the project structure and main functional modules.

---

## Project Overview

This is a frontend CMS project built with Vue 3 and Vite, suitable for building admin interfaces. The project uses Pinia for state management and integrates features such as routing, permission control, and component encapsulation.

---

## Main Functional Modules

- **User Authentication**: Includes login page and permission control logic.
- **Dashboard**: Provides a system overview page.
- **Content Management**: Supports creation, editing, and management of articles (archives).
- **Category Management**: Supports management of categories.
- **File Management**: Supports file upload and management.
- **System Management**: Includes system settings such as users, roles, permissions, and menus.
- **Error Pages**: Provides error pages for 403, 404, 500, etc.
- **Component Encapsulation**: Includes commonly used components (e.g., dialogs, pagination, forms).

---

## Technology Stack

- Vue 3
- Vite
- Pinia (state management)
- Vue Router
- Axios (network requests)
- Element Plus (UI component library)

---

## Project Structure

- `public/`: Static resource files.
- `src/api/`: API requests for interacting with the backend.
- `src/components/`: General and business components.
- `src/layouts/`: Layout components such as sidebar and navigation bar.
- `src/pages/`: Page components corresponding to different functional modules.
- `src/router/`: Routing configuration.
- `src/stores/`: Pinia state management modules.
- `src/utils/`: Utility functions such as permission checks and menu processing.
- `src/styles/`: Global styles and theme variables.

---

## Installation and Running

### Install Dependencies

```bash
npm install
```

### Run in Development Environment

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

---

## Contribution Guide

Contributions to code and documentation improvements are welcome. Please follow these steps:

1. Fork the project.
2. Create a new branch.
3. Commit your changes.
4. Create a Pull Request.

---

## License

This project is licensed under the MIT License. For details, please refer to the [LICENSE](LICENSE) file.