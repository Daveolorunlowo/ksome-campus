"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const orderRoutes_1 = __importDefault(require("./routes/orderRoutes"));
const locationRoutes_1 = __importDefault(require("./routes/locationRoutes"));
const errorHandler_1 = require("./middlewares/errorHandler");
const appError_1 = require("./utils/appError");
const app = (0, express_1.default)();
// Middlewares
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Routes
app.use('/api/auth', authRoutes_1.default);
app.use('/api/orders', orderRoutes_1.default);
app.use('/api/locations', locationRoutes_1.default);
app.get('/', (_req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'API is running',
    });
});
// Handle unhandled routes
app.all('*', (req, res, next) => {
    next(new appError_1.AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});
// Global Error Handler
app.use(errorHandler_1.globalErrorHandler);
exports.default = app;
