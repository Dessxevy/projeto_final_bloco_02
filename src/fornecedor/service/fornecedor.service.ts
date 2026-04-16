import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Fornecedor } from "../entities/fornecedor.entity";

@Injectable()
export class FornecedorService {

    constructor(
        @InjectRepository(Fornecedor)
        private fornecedorRepository: Repository<Fornecedor>,
    ) { }

    async findAll(): Promise<Fornecedor[]> {
        return this.fornecedorRepository.find({
            relations: {
                medicamentos: true
            }
        });
    }

    async findById(id: number): Promise<Fornecedor> {
        const fornecedor = await this.fornecedorRepository.findOne({
            where: { id },
            relations: {
                medicamentos: true
            }
        });

        if (!fornecedor) {
            throw new HttpException(
                "Fornecedor não encontrado!",
                HttpStatus.NOT_FOUND
            );
        }
        return fornecedor;
    }

    async create(fornecedor: Fornecedor): Promise<any> {

        const existe = await this.fornecedorRepository.findOne({
            where: { email: fornecedor.email }
        });
        if (existe) {
            throw new HttpException(
                "Fornecedor já cadastrado!",
                HttpStatus.BAD_REQUEST
            );
        }
        const novoFornecedor = await this.fornecedorRepository.save(fornecedor);

        return {
            mensagem: "Fornecedor criado com sucesso!",
            dados: novoFornecedor
        };
    }


    async update(fornecedor: Fornecedor): Promise<any> {
        if (!fornecedor.id) {
            throw new HttpException(
                "O ID é obrigatório para atualizar!",
                HttpStatus.BAD_REQUEST
            );
        }

        await this.findById(fornecedor.id);

        const atualizado = await this.fornecedorRepository.save(fornecedor);
        return {
            mensagem: "Fornecedor atualizado com sucesso!",
            dados: atualizado
        };
    }

    async delete(id: number): Promise<any> {
        await this.findById(id);
        await this.fornecedorRepository.delete(id);
        return {
            mensagem: "Fornecedor excluído com sucesso!"
        };
    }
}