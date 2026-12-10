"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const prismaClient_1 = __importDefault(require("../utils/prismaClient"));
const appError_1 = require("../utils/appError");
const signToken = (id) => {
    return jsonwebtoken_1.default.sign({ id }, (process.env.JWT_SECRET || 'tradehive-secret-key-2026'), {
        expiresIn: (process.env.JWT_EXPIRES_IN || '90d'),
    });
};
const register = async (req, res, next) => {
    try {
        const { name, email, password, phoneNumber, role, defaultHall } = req.body;
        if (!email || !email.includes('@')) {
            return next(new appError_1.AppError('Please provide a valid email address', 400));
        }
        const existingUser = await prismaClient_1.default.user.findUnique({ where: { email } });
        if (existingUser) {
            return next(new appError_1.AppError('Email already exists', 400));
        }
        const hashedPassword = await bcrypt_1.default.hash(password, 12);
        const newUser = await prismaClient_1.default.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                phoneNumber,
                role: role || 'STUDENT',
                defaultHall,
            },
        });
        const token = signToken(newUser.id);
        // Remove password from output
        const userResponse = { ...newUser, password: undefined };
        res.status(201).json({
            status: 'success',
            token,
            data: {
                user: userResponse,
            },
        });
    }
    catch (error) {
        next(new appError_1.AppError(error.message, 500));
    }
};
exports.register = register;
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return next(new appError_1.AppError('Please provide email and password!', 400));
        }
        const user = await prismaClient_1.default.user.findUnique({ where: { email } });
        if (!user || !(await bcrypt_1.default.compare(password, user.password))) {
            return next(new appError_1.AppError('Incorrect email or password', 401));
        }
        const token = signToken(user.id);
        // Remove password from output
        const userResponse = { ...user, password: undefined };
        res.status(200).json({
            status: 'success',
            token,
            data: {
                user: userResponse,
            },
        });
    }
    catch (error) {
        next(new appError_1.AppError(error.message, 500));
    }
};
exports.login = login;
