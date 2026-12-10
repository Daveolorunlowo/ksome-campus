"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.restrictTo = exports.protect = void 0;
const appError_1 = require("../utils/appError");
const prismaClient_1 = __importDefault(require("../utils/prismaClient"));
const protect = async (req, res, next) => {
    try {
        // DEVELOPMENT BYPASS
        let mockUser = await prismaClient_1.default.user.findFirst();
        if (!mockUser) {
            mockUser = await prismaClient_1.default.user.create({
                data: {
                    id: 'test-user-id',
                    name: 'Alex David',
                    email: 'alex.david@student.campus.edu.ng',
                    password: 'hashedpassword',
                    phoneNumber: '+234 800 000 0000',
                    role: 'STUDENT',
                }
            });
        }
        req.user = {
            ...mockUser,
            role: 'ADMIN', // Grants both STUDENT and RUNNER permissions in dev bypass
        };
        next();
    }
    catch (error) {
        next(new appError_1.AppError('Invalid token or token expired', 401));
    }
};
exports.protect = protect;
const restrictTo = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return next(new appError_1.AppError('You do not have permission to perform this action', 403));
        }
        next();
    };
};
exports.restrictTo = restrictTo;
