# Glory Admin Dashboard - Frontend

Glory is a powerful, data-driven admin dashboard built with React. It provides a comprehensive suite of tools for managing users, payments, promotions, and more through a sleek and intuitive interface.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![React](https://img.shields.io/badge/React-18.x-61dafb.svg?logo=react)

---

## 🚀 Features

- **📊 Comprehensive Dashboard**: Real-time overview of system metrics.
- **🔐 Robust Authentication**:
  - Secure Login/Register flows.
  - Password recovery and OTP verification.
  - Role-based private routes.
- **👥 User Management**: Manage system users and their details.
- **💳 Financial Suite**:
  - Payment tracking and Transaction history.
  - Membership and Subscription plan management.
- **💬 Communication Hub**:
  - Built-in Email system.
  - In-app Messaging.
- **📢 Marketing Tools**: Manage promotions and social media integrations.
- **🌐 Site Management**: CRM and Website configuration modules.
- **❓ Support System**: Centralized FAQs management.

---

## 🛠 Tech Stack

- **Frontend**: [React](https://reactjs.org/) (v18+)
- **Routing**: [React Router](https://reactrouter.com/) (v6)
- **Styling**: [Bootstrap](https://getbootstrap.com/) & [React Bootstrap](https://react-bootstrap.github.io/)
- **Forms**: [Formik](https://formik.org/) & [Yup](https://github.com/jquense/yup)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Notifications**: [React Toastify](https://fkhadra.github.io/react-toastify/)

---

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/Glory_FE.git
   cd Glory_FE
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Environment Variables**:
   Create a `.env` file in the root directory based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

The app will be available at `http://localhost:3000`.

---

## 📂 Project Structure

```text
src/
├── Auth/           # Authentication modules (Login, Register, etc.)
├── Components/     # Reusable UI components
├── Data/           # Routes and static data definitions
├── Layout/         # App layouts (Sidebar, Header, Dashboard)
├── Page/           # Main page views
└── Routes/         # Routing logic and PrivateRoute implementation
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the Project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

**Developed by [Qundeel Haider](https://github.com/imqundeelhaider)**
