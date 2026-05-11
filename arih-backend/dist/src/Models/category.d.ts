import { Model } from 'sequelize-typescript';
import { Optional } from 'sequelize';
import { Words } from './words';
import { Product } from './product';
interface CategoryAttributes {
    id: number;
    name: string;
    description: string;
    words?: Words;
    products?: Product[];
}
interface CategoryCreationAttributes extends Optional<CategoryAttributes, 'id'> {
}
export declare class Category extends Model<CategoryAttributes, CategoryCreationAttributes> {
    name: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
    words: Words;
    products: Product[];
}
export {};
//# sourceMappingURL=category.d.ts.map