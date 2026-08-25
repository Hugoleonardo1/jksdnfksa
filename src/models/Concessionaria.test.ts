import { Concessionaria } from './Concessionaria';

describe('Modelo Concessionaria', () => {
    it('deve criar uma concessionaria corretamente com nome cnpj e cidade', () => {
        // 1. Preparação (Arrange)
        const nomeDaConcessionaria = 'Hipervel (Honda)';
        const cnpjDaConcessionaria = ' 20.630.099/0001-12';
        const cidadeDaConcessionaria = 'Itapetininga - SP'

        const concessionaria = new Concessionaria (nomeDaConcessionaria, cnpjDaConcessionaria, cidadeDaConcessionaria);

        expect(concessionaria.nome).toBe('Hipervel (Honda)');
        expect(concessionaria.cnpj).toBe(' 20.630.099/0001-12');
        expect(concessionaria.cidade).toBe('Itapetininga - SP');
        expect(concessionaria.id).toBeNull();
    });
});