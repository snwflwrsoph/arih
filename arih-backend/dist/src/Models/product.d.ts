import { Model } from 'sequelize-typescript';
import { Optional } from 'sequelize';
import { Nutrition } from './nutrition';
import { Category } from './category';
interface ProductAttributes {
    id: number;
    name: string;
    prod_description: string;
    main_color: string;
    acc_color: string;
    image: string;
    category?: Category;
    nutrition?: Nutrition;
}
interface ProductCreationAttributes extends Optional<ProductAttributes, 'id'> {
}
export declare class Product extends Model<ProductAttributes, ProductCreationAttributes> {
    name: string;
    prod_description: string;
    main_color: string;
    acc_color: string;
    image: string;
    categoryId: number;
    category: Category;
    nutrition: Nutrition;
    createdAt: Date;
    updatedAt: Date;
}
export {};
//# sourceMappingURL=product.d.ts.map