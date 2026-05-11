"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Words = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const category_1 = require("./category");
;
let Words = class Words extends sequelize_typescript_1.Model {
};
exports.Words = Words;
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Words.prototype, "w1", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Words.prototype, "w2", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Words.prototype, "w3", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Words.prototype, "w4", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => category_1.Category),
    sequelize_typescript_1.Column,
    __metadata("design:type", Number)
], Words.prototype, "categoryId", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => category_1.Category),
    __metadata("design:type", category_1.Category)
], Words.prototype, "category", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", Date)
], Words.prototype, "createdAt", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", Date)
], Words.prototype, "updatedAt", void 0);
exports.Words = Words = __decorate([
    (0, sequelize_typescript_1.Table)({
        tableName: "Words"
    })
], Words);
//# sourceMappingURL=words.js.map