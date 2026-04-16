import {Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put} from "@nestjs/common";
import { MedicamentosService } from "../service/categoria.service";
import { Medicamentos } from "../entity/categoria.entities";

@Controller("/medicamentos")
export class MedicamentosController {

    constructor(private readonly medicamentosService: MedicamentosService) { }

    @Get()
    @HttpCode(HttpStatus.OK)
    findAll(): Promise<Medicamentos[]> {
        return this.medicamentosService.findAll();
    }

    @Get('/:id')
    @HttpCode(HttpStatus.OK)
    findById(@Param('id', ParseIntPipe) id: number): Promise<Medicamentos> {
        return this.medicamentosService.findById(id);
    }

    @Get('/categoria/:categoria')
    @HttpCode(HttpStatus.OK)
    findByCategoria(@Param('categoria') categoria: string): Promise<Medicamentos[]> {
        return this.medicamentosService.findAllByCategorias(categoria);
    }

    @Post('/cadastrar')
    @HttpCode(HttpStatus.CREATED)
    create(@Body() medicamentos: Medicamentos): Promise<any> {
        return this.medicamentosService.create(medicamentos);
    }

    @Put()
    @HttpCode(HttpStatus.OK)
    update(@Body() medicamentos: Medicamentos): Promise<any> {
        return this.medicamentosService.update(medicamentos);
    }

    @Delete('/:id')
    @HttpCode(HttpStatus.OK)
    delete(@Param('id', ParseIntPipe) id: number): Promise<any> {
        return this.medicamentosService.delete(id);
    }
}