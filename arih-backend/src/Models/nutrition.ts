import { Table, Model, Column, CreatedAt, UpdatedAt, DataType, ForeignKey, AllowNull, BelongsTo} from 'sequelize-typescript';
import {Optional} from 'sequelize';
import { Product } from './product';

interface NutritionAttributes{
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

interface NutritionCreationAttributes extends Optional<NutritionAttributes, 'id'>{};

@Table ({
    tableName: "Nutrtion"
})

export class Nutrition extends Model<NutritionAttributes, NutritionCreationAttributes>{
    @Column
    servingSize!: string;

    @Column
    calories!: string;

    @Column
    totalFat!: string;

    @Column
    saturatedFat?: string;

    @Column
    transFat?: string;

    @Column
    cholesterol?: string;

    @Column
    sodium!: string;

    @Column
    totalCarbs!: string;

    @Column
    dietaryFiber?: string;

    @Column
    totalSugars!: string;

    @Column
    addedSugars?: string;

    @Column
    protein!: string;

    @Column
    thiamin?: string;

    @Column
    riboflavin?: string;

    @Column
    niacin?: string;

    @Column
    vitaminB6?: string;

    @Column
    pantothenicAcid?: string;

    @Column
    zinc?: string;

    @Column
    ingredients!: string;
    
    @ForeignKey(() => Product)
    @Column
    productId!: number;

    @BelongsTo(() => Product)
    product!: Product;

    @Column
    createdAt!: Date;

    @Column
    updatedAt!: Date;

}