import { Model } from 'sequelize-typescript';
import { Optional } from 'sequelize';
import { Product } from './product';
interface NutritionAttributes {
    id: number;
    servingSize: string;
    calories: string;
    totalFat: string;
    saturatedFat: string;
    transFat: string;
    cholesterol: string;
    sodium: string;
    totalCarbs: string;
    dietaryFiber: string;
    totalSugars: string;
    addedSugars: string;
    protein: string;
    thiamin: string;
    riboflavin: string;
    niacin: string;
    vitaminB6: string;
    pantothenicAcid: string;
    zinc: string;
    ingredients: string;
    product?: Product;
}
interface NutritionCreationAttributes extends Optional<NutritionAttributes, 'id'> {
}
export declare class Nutrition extends Model<NutritionAttributes, NutritionCreationAttributes> {
    servingSize: string;
    calories: string;
    totalFat: string;
    saturatedFat?: string;
    transFat?: string;
    cholesterol?: string;
    sodium: string;
    totalCarbs: string;
    dietaryFiber?: string;
    totalSugars: string;
    addedSugars?: string;
    protein: string;
    thiamin?: string;
    riboflavin?: string;
    niacin?: string;
    vitaminB6?: string;
    pantothenicAcid?: string;
    zinc?: string;
    ingredients: string;
    productId: number;
    product: Product;
    createdAt: Date;
    updatedAt: Date;
}
export {};
//# sourceMappingURL=nutrition.d.ts.map