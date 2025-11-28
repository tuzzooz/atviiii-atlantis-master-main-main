import Construtor from "../interfaces/construtor";

export default abstract class Diretor<T> {
    protected construtor!: Construtor<T>

    constructor(construtor?: Construtor<T>) {
        if (construtor) this.construtor = construtor
    }

    public abstract construir(): T
}