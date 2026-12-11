"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteMe = exports.changePassword = exports.updateMe = exports.getMe = exports.login = exports.register = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const crypto_1 = require("crypto");
const prismaClient_1 = __importDefault(require("../utils/prismaClient"));
const appError_1 = require("../utils/appError");
const jwt_1 = require("../utils/jwt");
const signToken = (id) => {
    return jsonwebtoken_1.default.sign({ id }, (0, jwt_1.getJwtSecret)(), {
        expiresIn: (process.env.JWT_EXPIRES_IN || '90d'),
    });
};
const register = async (req, res, next) => {
    try {
        const { name, email, password, phoneNumber, role, defaultHall } = req.body;
        const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
        if (!normalizedEmail || !normalizedEmail.includes('@')) {
            return next(new appError_1.AppError('Please provide a valid email address', 400));
        }
        if (typeof name !== 'string' || !name.trim() || typeof password !== 'string' || password.length < 6) {
            return next(new appError_1.AppError('Please provide a name and a password of at least 6 characters', 400));
        }
        if (role && !['BUYER', 'SELLER', 'STUDENT'].includes(role)) {
            return next(new appError_1.AppError('Invalid account type', 400));
        }
        const existingUser = await prismaClient_1.default.user.findUnique({ where: { email: normalizedEmail } });
        if (existingUser) {
            return next(new appError_1.AppError('Email already exists', 400));
        }
        const hashedPassword = await bcrypt_1.default.hash(password, 12);
        const newUser = await prismaClient_1.default.user.create({
            data: {
                name: name.trim(),
                email: normalizedEmail,
                password: hashedPassword,
                phoneNumber: typeof phoneNumber === 'string' ? phoneNumber.trim() : '',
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
        const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
        if (!normalizedEmail || typeof password !== 'string' || !password) {
            return next(new appError_1.AppError('Please provide email and password!', 400));
        }
        const user = await prismaClient_1.default.user.findUnique({ where: { email: normalizedEmail } });
        if (!user || user.role === 'DELETED' || !(await bcrypt_1.default.compare(password, user.password))) {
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
const getMe = async (req, res, next) => {
    try {
        const { password, ...user } = req.user;
        res.status(200).json({ status: 'success', data: { user } });
    }
    catch (error) {
        next(new appError_1.AppError(error.message, 500));
    }
};
exports.getMe = getMe;
const updateMe = async (req, res, next) => {
    try {
        const { name, email, phoneNumber, defaultHall } = req.body;
        const updates = {};
        if (name !== undefined) {
            if (typeof name !== 'string' || !name.trim()) {
                return next(new appError_1.AppError('Name cannot be empty', 400));
            }
            updates.name = name.trim();
        }
        if (email !== undefined) {
            if (typeof email !== 'string' || !email.trim().includes('@')) {
                return next(new appError_1.AppError('Please provide a valid email address', 400));
            }
            updates.email = email.trim().toLowerCase();
        }
        if (phoneNumber !== undefined) {
            if (typeof phoneNumber !== 'string') {
                return next(new appError_1.AppError('Phone number must be text', 400));
            }
            updates.phoneNumber = phoneNumber.trim();
        }
        if (defaultHall !== undefined) {
            if (defaultHall !== null && typeof defaultHall !== 'string') {
                return next(new appError_1.AppError('Default location must be text', 400));
            }
            updates.defaultHall = typeof defaultHall === 'string' ? defaultHall.trim() || null : null;
        }
        if (Object.keys(updates).length === 0) {
            return next(new appError_1.AppError('Provide at least one profile field to update', 400));
        }
        if (updates.email) {
            const existingUser = await prismaClient_1.default.user.findUnique({ where: { email: updates.email } });
            if (existingUser && existingUser.id !== req.user.id) {
                return next(new appError_1.AppError('Email already exists', 400));
            }
        }
        const updatedUser = await prismaClient_1.default.user.update({
            where: { id: req.user.id },
            data: updates,
        });
        const { password, ...user } = updatedUser;
        res.status(200).json({ status: 'success', data: { user } });
    }
    catch (error) {
        next(new appError_1.AppError(error.message, 500));
    }
};
exports.updateMe = updateMe;
const changePassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword } = req.body;
        if (typeof currentPassword !== 'string' || typeof newPassword !== 'string') {
            return next(new appError_1.AppError('Please provide your current and new password', 400));
        }
        if (newPassword.length < 8) {
            return next(new appError_1.AppError('New password must be at least 8 characters', 400));
        }
        if (!(await bcrypt_1.default.compare(currentPassword, req.user.password))) {
            return next(new appError_1.AppError('Current password is incorrect', 401));
        }
        const password = await bcrypt_1.default.hash(newPassword, 12);
        await prismaClient_1.default.user.update({
            where: { id: req.user.id },
            data: { password },
        });
        res.status(200).json({ status: 'success', message: 'Password updated successfully' });
    }
    catch (error) {
        next(new appError_1.AppError(error.message, 500));
    }
};
exports.changePassword = changePassword;
const deleteMe = async (req, res, next) => {
    try {
        const { currentPassword, confirmation } = req.body;
        if (typeof currentPassword !== 'string' || confirmation !== 'DELETE') {
            return next(new appError_1.AppError('Enter your password and type DELETE to confirm', 400));
        }
        if (!(await bcrypt_1.default.compare(currentPassword, req.user.password))) {
            return next(new appError_1.AppError('Current password is incorrect', 401));
        }
        const deletedEmail = `deleted-${req.user.id}@deleted.tradehive.invalid`;
        const password = await bcrypt_1.default.hash((0, crypto_1.randomBytes)(32).toString('hex'), 12);
        const originalName = req.user.name;
        const originalPhone = req.user.phoneNumber;
        await prismaClient_1.default.$transaction([
            prismaClient_1.default.notification.deleteMany({ where: { userId: req.user.id } }),
            prismaClient_1.default.product.updateMany({
                where: { sellerName: originalName, sellerPhone: originalPhone },
                data: { sellerName: 'Deleted Account', sellerDepartment: '', sellerPhone: '' },
            }),
            prismaClient_1.default.offer.updateMany({
                where: { buyerName: originalName, buyerPhone: originalPhone },
                data: { buyerName: 'Deleted Account', buyerPhone: '' },
            }),
            prismaClient_1.default.wantedRequest.updateMany({
                where: { requesterName: originalName, requesterPhone: originalPhone },
                data: { requesterName: 'Deleted Account', requesterDepartment: '', requesterPhone: '' },
            }),
            prismaClient_1.default.chatThread.updateMany({
                where: { buyerName: originalName, buyerPhone: originalPhone },
                data: { buyerName: 'Deleted Account', buyerPhone: '' },
            }),
            prismaClient_1.default.chatThread.updateMany({
                where: { sellerName: originalName, sellerPhone: originalPhone },
                data: { sellerName: 'Deleted Account', sellerPhone: '' },
            }),
            prismaClient_1.default.user.update({
                where: { id: req.user.id },
                data: {
                    name: 'Deleted Account',
                    email: deletedEmail,
                    password,
                    phoneNumber: '',
                    defaultHall: null,
                    role: 'DELETED',
                },
            }),
        ]);
        res.status(200).json({
            status: 'success',
            message: 'Your account has been anonymized. Order records have been retained.',
        });
    }
    catch (error) {
        next(new appError_1.AppError(error.message, 500));
    }
};
exports.deleteMe = deleteMe;
