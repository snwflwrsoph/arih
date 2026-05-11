import { Table, Model, Column, CreatedAt, UpdatedAt, DataType, ForeignKey, AllowNull, HasOne, HasMany} from 'sequelize-typescript';
import {Optional} from 'sequelize';
import { Words } from './words';
import { Product } from './product';

interface CategoryAttributes{
    id: number;
    name: string;
    description: string;
    words?: Words;
    products?: Product[];
}

interface CategoryCreationAttributes extends Optional<CategoryAttributes, 'id'>{};

@Table ({
    tableName: "Categories"
})

export class Category extends Model<CategoryAttributes, CategoryCreationAttributes>{
    @Column
    name!: string;

    @Column
    description!: string;

    @Column
    createdAt!: Date;

    @Column
    updatedAt!: Date;

    @HasOne(() => Words)
    words!: Words;

    @HasMany(() => Product)
    products!: Product[];
}