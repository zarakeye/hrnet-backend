"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Fichier: src/routes/auth.routes.ts
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const router = (0, express_1.Router)();
router.post('/register', auth_controller_1.register);
router.post('/login', auth_controller_1.login);
router.get("/test", (req, res) => {
    res.send("Register route is alive!");
});
exports.default = router;
