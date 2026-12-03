// O "porteiro" dos dados: as páginas importam SEMPRE daqui (@/lib/banco).
//
// Os dados vêm da API (banco-api.js), que fala com o back-end em Node + Express.
// Como as funções têm sempre os mesmos nomes, nenhuma página precisa mudar.
export * from "./banco-api";