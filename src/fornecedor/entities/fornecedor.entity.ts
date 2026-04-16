import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { IsEmail, IsNotEmpty } from "class-validator";
import { Medicamentos } from "../../categoria/entity/categoria.entities";

@Entity({ name: "tb_fornecedores" })
export class Fornecedor {

    @PrimaryGeneratedColumn()
    id!: number;

    @IsNotEmpty()
    @Column({ length: 100 })
    nome!: string;

    @IsNotEmpty()
    @Column({ length: 20 })
    telefone!: string;

    @IsEmail()
    @IsNotEmpty()
    @Column({ length: 100 })
    email!: string;

    @OneToMany(() => Medicamentos, (medicamento) => medicamento.fornecedor)
    medicamentos!: Medicamentos[];
}