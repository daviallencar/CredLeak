// Base FICTICIA de vazamentos por e-mail. Simula o que uma consulta a uma
// base de breaches (ex.: HIBP "breached account") retornaria. Usado porque a
// API real de breach por e-mail exige chave paga + backend. Os dados aqui
// sao inventados para fins didaticos.
//
// tiposDados: categorias de dado expostas no vazamento.
// senhaEmTextoClaro: agrava o risco (credencial diretamente utilizavel).

export const breachesMock = {
  'ana.ribeiro@empresa-exemplo.com': [
    {
      nome: 'CloudInvoice',
      ano: 2019,
      tiposDados: ['E-mail', 'Senha', 'Nome'],
      senhaEmTextoClaro: true,
    },
    {
      nome: 'MarketingList',
      ano: 2021,
      tiposDados: ['E-mail', 'Telefone'],
      senhaEmTextoClaro: false,
    },
  ],
  'bruno.lima@empresa-exemplo.com': [
    {
      nome: 'ForumDev',
      ano: 2020,
      tiposDados: ['E-mail', 'Senha (hash)', 'Usuario'],
      senhaEmTextoClaro: false,
    },
  ],
  'carla.mendes@empresa-exemplo.com': [],
  'diego.souza@empresa-exemplo.com': [
    {
      nome: 'GameServerLeak',
      ano: 2016,
      tiposDados: ['E-mail', 'Senha', 'IP'],
      senhaEmTextoClaro: true,
    },
    {
      nome: 'ShopOnline',
      ano: 2018,
      tiposDados: ['E-mail', 'Senha', 'Endereco', 'Cartao (parcial)'],
      senhaEmTextoClaro: true,
    },
    {
      nome: 'SocialApp',
      ano: 2021,
      tiposDados: ['E-mail', 'Telefone', 'Nome'],
      senhaEmTextoClaro: false,
    },
  ],
  'elaine.castro@empresa-exemplo.com': [],
}

export function buscarBreaches(email) {
  return breachesMock[email?.toLowerCase()] || []
}
