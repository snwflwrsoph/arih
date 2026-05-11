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
exports.Nutrition = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const product_1 = require("./product");
;
let Nutrition = class Nutrition extends sequelize_typescript_1.Model {
};
exports.Nutrition = Nutrition;
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Nutrition.prototype, "servingSize", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Nutrition.prototype, "calories", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Nutrition.prototype, "totalFat", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Nutrition.prototype, "saturatedFat", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Nutrition.prototype, "transFat", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Nutrition.prototype, "cholesterol", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Nutrition.prototype, "sodium", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Nutrition.prototype, "totalCarbs", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Nutrition.prototype, "dietaryFiber", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Nutrition.prototype, "totalSugars", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Nutrition.prototype, "addedSugars", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Nutrition.prototype, "protein", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Nutrition.prototype, "thiamin", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Nutrition.prototype, "riboflavin", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Nutrition.prototype, "niacin", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Nutrition.prototype, "vitaminB6", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Nutrition.prototype, "pantothenicAcid", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Nutrition.prototype, "zinc", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", String)
], Nutrition.prototype, "ingredients", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => product_1.Product),
    sequelize_typescript_1.Column,
    __metadata("design:type", Number)
], Nutrition.prototype, "productId", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => product_1.Product),
    __metadata("design:type", product_1.Product)
], Nutrition.prototype, "product", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", Date)
], Nutrition.prototype, "createdAt", void 0);
__decorate([
    sequelize_typescript_1.Column,
    __metadata("design:type", Date)
], Nutrition.prototype, "updatedAt", void 0);
exports.Nutrition = Nutrition = __decorate([
    (0, sequelize_typescript_1.Table)({
        tableName: "Nutrtion"
    })
], Nutrition);
//# sourceMappingURL=nutrition.js.map