"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// Fichier: src/app.ts
const express_1 = __importDefault(require("express"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_middleware_1 = __importDefault(require("./middlewares/morgan.middleware"));
const error_middleware_1 = __importDefault(require("./middlewares/error.middleware"));
const auth_route_1 = __importDefault(require("./routes/auth.route"));
const user_route_1 = __importDefault(require("./routes/user.route"));
const employee_route_1 = __importDefault(require("./routes/employee.route"));
const morgan_1 = __importDefault(require("morgan"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)({
    // origin: 'http://localhost:5173',
    origin: process.env.NODE_ENV === 'development' ? 'http://localhost:5173' : 'https://h-rnet-flame.vercel.app/',
    credentials: true
}));
app.use((0, morgan_1.default)('dev'));
app.use((0, helmet_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, cookie_parser_1.default)());
// 🚫 Désactive le cache navigateur pour les routes API
app.use((_, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
});
app.use(morgan_middleware_1.default);
app.use('/api/auth', auth_route_1.default);
app.use('/api/users', user_route_1.default);
app.use('/api/employees', employee_route_1.default);
app.get('/ping', (_, res) => {
    res.status(200).send('pong');
});
app.get('/', (_, res) => {
    res.send('✅ API Backend opérationnelle');
});
app.use(error_middleware_1.default);
exports.default = app;
