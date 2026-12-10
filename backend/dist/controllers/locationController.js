"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLocations = void 0;
const locations_1 = require("../utils/locations");
const getLocations = (req, res) => {
    res.status(200).json({
        status: 'success',
        data: {
            locations: locations_1.BOWEN_LOCATIONS,
        },
    });
};
exports.getLocations = getLocations;
