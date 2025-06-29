"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const client_1 = __importDefault(require("../prisma/client"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const generateToken_1 = require("../utils/generateToken");
const config_1 = __importDefault(require("../config/config"));
const ApiError_1 = __importDefault(require("../errors/ApiError"));
const register = async (req, res) => {
    const { email, password, firstName, lastName } = req.body;
    const hashedPassword = await bcryptjs_1.default.hash(password, 10);
    const user = await client_1.default.user.create({
        data: { email, password: hashedPassword, firstName, lastName },
    });
    const token = (0, generateToken_1.generateToken)(user.id);
    res.cookie('token', token, {
        httpOnly: true,
        maxAge: config_1.default.cookieExpire * 24 * 60 * 60 * 1000,
    });
    res.status(201).json({ id: user.id, email: user.email });
};
exports.register = register;
const login = async (req, res) => {
    const { email, password } = req.body;
    const user = await client_1.default.user.findUnique({ where: { email } });
    if (!user || !(await bcryptjs_1.default.compare(password, user.password))) {
        throw new ApiError_1.default(401, 'Invalid credentials');
    }
    const token = (0, generateToken_1.generateToken)(user.id);
    res.cookie('token', token, {
        httpOnly: true,
        maxAge: config_1.default.cookieExpire * 24 * 60 * 60 * 1000,
    });
    res.status(200).json({ id: user.id, email: user.email });
};
exports.login = login;
