import { Medicamentos } from '../entity/categoria.entities';
import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DeleteResult, ILike, Repository } from "typeorm";

@Injectable()
export class MedicamentosService {

    constructor(
        @InjectRepository(Medicamentos)
        private medicamentosRepository: Repository<Medicamentos>,
    ) { }

    async findByMedicamentos(nome_medicamento: string): Promise<Medicamentos[]> {
        return this.medicamentosRepository.find({
            where: {
                nome_medicamento: ILike(`%${nome_medicamento}%`)
            },
            relations: {
                fornecedor: true
            }
        });
    }

    async findById(id: number): Promise<Medicamentos> {
        const medicamento = await this.medicamentosRepository.findOne({
            where: { id },
            relations: {
                fornecedor: true
            }
        });

        if (!medicamento) {
            throw new HttpException(
                'Medicamento não encontrado!',
                HttpStatus.NOT_FOUND
            );
        }

        return medicamento;
    }

    async findAll(): Promise<Medicamentos[]> {
        return this.medicamentosRepository.find({
            relations: {
                fornecedor: true
            }
        });
    }

    async findAllByCategorias(categoria: string): Promise<Medicamentos[]> {
        return this.medicamentosRepository.find({
            where: {
                categoria: ILike(`%${categoria}%`)
            },
            relations: {
                fornecedor: true
            }
        });
    }

    async create(medicamento: Medicamentos): Promise<{ mensagem: string, dados: Medicamentos }> {
        const busca = await this.medicamentosRepository.findOne({
            where: { nome_medicamento: medicamento.nome_medicamento }
        });

        if (busca) {
            throw new HttpException(
                "O Medicamento já existe! Cadastre um novo.",
                HttpStatus.BAD_REQUEST
            );
        }
        const novoMedicamento = await this.medicamentosRepository.save(medicamento);

        return {
            mensagem: "Medicamento criado com sucesso!",
            dados: novoMedicamento
        };
    }


    async update(medicamentos: Medicamentos): Promise<{ mensagem: string, dados: Medicamentos }> {
        if (!medicamentos.id) {
            throw new HttpException(
                "O ID é obrigatório para atualizar!",
                HttpStatus.BAD_REQUEST
            );
        }
        await this.findById(medicamentos.id);
        const atualizado = await this.medicamentosRepository.save(medicamentos);

        return {
            mensagem: "Medicamento atualizado com sucesso!",
            dados: atualizado
        };
    }

    async delete(id: number): Promise<{ mensagem: string }> {
        await this.findById(id);
        await this.medicamentosRepository.delete(id);

        return {
            mensagem: "Medicamento excluído com sucesso!"
        };
    }
}