"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.restrictTo = exports.protect = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const appError_1 = require("../utils/appError");
const prismaClient_1 = __importDefault(require("../utils/prismaClient"));
const jwt_1 = require("../utils/jwt");
const protect = async (req, res, next) => {
    const authorization = req.headers.authorization;
    if (!authorization || !authorization.startsWith('Bearer ')) {
        return next(new appError_1.AppError('Please log in to access this resource', 401));
    }
    let payload;
    try {
        const verified = jsonwebtoken_1.default.verify(authorization.slice('Bearer '.length), (0, jwt_1.getJwtSecret)());
        if (typeof verified === 'string' || typeof verified.id !== 'string') {
            return next(new appError_1.AppError('Invalid token or token expired', 401));
        }
        payload = verified;
    }
    catch (error) {
        return next(new appError_1.AppError('Invalid token or token expired', 401));
    }
    try {
        const user = await prismaClient_1.default.user.findUnique({ where: { id: payload.id } });
        if (!user || user.role === 'DELETED') {
            return next(new appError_1.AppError('This account is no longer available', 401));
        }
        req.user = user;
        return next();
    }
    catch (error) {
        return next(error);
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
