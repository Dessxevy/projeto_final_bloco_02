import { IsNotEmpty } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "tb_medicamentos" })
export class Medicamentos {

    @PrimaryGeneratedColumn()
    id!: number;

    @IsNotEmpty()
    @Column({ length: 100, nullable: false })
    nome_medicamento!: string;

    @IsNotEmpty()
    @Column("int")
    quantidade_estoque!: number;

    @IsNotEmpty()
    @Column({ type: "date" })
    data_vencimento!: Date;

    @IsNotEmpty()
    @Column({ length: 100, nullable: false })
    categoria!: string;

    @IsNotEmpty()
    @Column()
    precisa_receita!: boolean;

    @IsNotEmpty()
    @Column("decimal", { precision: 10, scale: 2 })
    preco!: number;

}