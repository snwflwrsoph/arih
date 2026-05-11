import { Model } from 'sequelize-typescript';
import { Optional } from 'sequelize';
import { Category } from './category';
interface WordsAttributes {
    id: number;
    w1: string;
    w2: string;
    w3: string;
    w4: string;
    category?: Category;
}
interface WordsCreationAttributes extends Optional<WordsAttributes, 'id'> {
}
export declare class Words extends Model<WordsAttributes, WordsCreationAttributes> {
    w1: string;
    w2: string;
    w3: string;
    w4: string;
    categoryId: number;
    category: Category;
    createdAt: Date;
    updatedAt: Date;
}
export {};
//# sourceMappingURL=words.d.ts.map