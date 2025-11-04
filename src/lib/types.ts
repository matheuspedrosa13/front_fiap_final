export type Usuario = { id: string; nome: string; email: string; senha: string }
export type Alerta = { id: string; tipo: string; mensagem: string; envio?: string }
export type Banco = { id: string; nome: string; codigo: string }
export type Cartao = { id: string; numeroParcial: string; bandeira: string; limite: string; fechamentoFatura: string; vencimentoFatura: string }
export type Transacao = { id: string; descricacao: string; categoria: string; dataCompra: string; valor: number; parcelado: boolean; numeroParcelas: number }
