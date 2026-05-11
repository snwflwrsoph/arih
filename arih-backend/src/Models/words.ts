import { Table, Model, Column, CreatedAt, UpdatedAt, DataType, ForeignKey, AllowNull, BelongsTo} from 'sequelize-typescript';
import {Optional} from 'sequelize';
import { Category } from './category';

interface WordsAttributes{
    id: number;
    w1: string;
    w2: string;
    w3: string;
    w4: string;
    category?: Category;
}

interface WordsCreationAttributes extends Optional<WordsAttributes, 'id'>{};

@Table ({
    tableName: "Words"
})

export class Words extends Model<WordsAttributes, WordsCreationAttributes>{
    @Column
    w1!: string;

    @Column
    w2!: string;

    @Column
    w3!: string;

    @Column
    w4!: string;

    @ForeignKey(() => Category)
    @Column
    categoryId!: number;

    @BelongsTo(() => Category)
    category!: Category;

    @Column
    createdAt!: Date;

    @Column
    updatedAt!: Date;

}