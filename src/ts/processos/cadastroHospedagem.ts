import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import Cliente from "../modelos/cliente";
import Acomodacao from "../modelos/acomodacao";

export default class CadastroHospedagem extends Processo {
    processar(): void {
        console.clear()
        console.log('Registro de hospedagem')
        const armazem = Armazem.InstanciaUnica

        const titulares: Cliente[] = armazem.Clientes.filter(c => c.Titular == undefined)
        if (titulares.length === 0) {
            console.log('Não há clientes cadastrados para registrar hospedagem.')
            return
        }

        console.log('Selecione o titular para hospedagem:')
        titulares.forEach((t, idx) => console.log(`${idx} - ${t.Nome} (${t.NomeSocial})`))
        const idxTitular = this.entrada.receberNumero('Escolha o índice do titular:')
        if (idxTitular < 0 || idxTitular >= titulares.length) {
            console.log('Índice de titular inválido.')
            return
        }
        const cliente = titulares[idxTitular]

        const acomodacoes: Acomodacao[] = armazem.Acomodacoes
        if (acomodacoes.length === 0) {
            console.log('Não há acomodações cadastradas.')
            return
        }

        console.log('Selecione o tipo de acomodação:')
        acomodacoes.forEach((a, idx) => console.log(`${idx} - ${a.NomeAcomadacao.toString()}`))
        const idxAcomodacao = this.entrada.receberNumero('Escolha o índice da acomodação:')
        if (idxAcomodacao < 0 || idxAcomodacao >= acomodacoes.length) {
            console.log('Índice de acomodação inválido.')
            return
        }

        const acomodacao = acomodacoes[idxAcomodacao]
        cliente.Acomodacao = acomodacao

        console.log(`Hospedagem registrada: ${cliente.Nome} -> ${acomodacao.NomeAcomadacao}`)
    }
}
