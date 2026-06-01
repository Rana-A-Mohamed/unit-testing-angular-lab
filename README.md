# Unit Testing Angular Lab

This project is an Angular lab focused on unit testing components and services using **Vitest** and **Angular Testing Utilities**.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [Angular CLI](https://angular.dev/tools/cli) (`npm install -g @angular/cli`)

---

## 📦 Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/Rana-A-Mohamed/unit-testing-angular-lab.git
cd unit-testing-angular-lab
npm install
```

---

## ▶️ How to Run

### 1. Start the Development Server

```bash
ng serve
```

Then open your browser and navigate to `http://localhost:4200/`.  
The app will automatically reload when you modify source files.

---

### 2. Run Unit Tests

```bash
ng test
```

This runs all unit tests using the **Vitest** test runner.  
You will see pass/fail results for:
- `CounterComponent` — tests increment, decrement, and lower-bound logic
- `UserService` — tests HTTP data fetching and error handling

---

### 3. Build for Production

```bash
ng build
```

Build artifacts will be stored in the `dist/` directory, optimized for performance.

---

## 🧪 What's Being Tested

| File | Description |
|---|---|
| `counter.component.spec.ts` | Unit tests for the CounterComponent |
| `user.service.spec.ts` | Unit tests for the UserService (with HttpTestingController) |

---

## 📁 Project Structure

```
src/
└── app/
    ├── counter.component.ts       # Counter feature component
    ├── counter.component.spec.ts  # Counter unit tests
    ├── user.service.ts            # User data service (HTTP)
    └── user.service.spec.ts       # UserService unit tests
```

---

## 📚 Resources

- [Angular Testing Guide](https://angular.dev/guide/testing)
- [Vitest Docs](https://vitest.dev/)
- [Angular CLI Reference](https://angular.dev/tools/cli)
