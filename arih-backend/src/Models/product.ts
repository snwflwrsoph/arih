import { Table, Model, Column, CreatedAt, UpdatedAt, DataType, ForeignKey, AllowNull, HasOne, BelongsTo} from 'sequelize-typescript';
import {Optional} from 'sequelize';
import { Nutrition } from './nutrition';
import { Category } from './category';

interface ProductAttributes{
    id: number;
    name: string;
    prod_description: string;
    main_color: string;
    acc_color: string;
    image: string;
    category?: Category;
    nutrition?: Nutrition;
}

interface ProductCreationAttributes extends Optional<ProductAttributes, 'id'>{};

@Table ({
    tableName: "Products"
})

export class Product extends Model<ProductAttributes, ProductCreationAttributes>{
    @Column
    name!: string;

    @Column
    prod_description!: string;

    @Column
    main_color!: string;

    @Column
    acc_color!: string;

    @Column
    image!: string;

    @ForeignKey(() => Category)
    @Column
    categoryId!: number;

    @BelongsTo(() => Category)
    category!: Category;

    @HasOne(() => Nutrition)
    nutrition!: Nutrition;

    @Column
    createdAt!: Date;

    @Column
    updatedAt!: Date;
}