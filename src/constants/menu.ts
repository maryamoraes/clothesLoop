// Só a Loja tem rota; os outros ficam estáticos (rota: null)
export const MENU = [
  {
    nome: 'Loja',
    icone: { ios: 'house.fill', android: 'home', web: 'home' },
    rota: '/cadastro',
  },
  {
    nome: 'Vendas',
    icone: { ios: 'chart.line.uptrend.xyaxis', android: 'trending_up', web: 'trending_up' },
    rota: null,
  },
  {
    nome: 'Financeiro',
    icone: { ios: 'dollarsign.circle.fill', android: 'attach_money', web: 'attach_money' },
    rota: null,
  },
  {
    nome: 'Estoque',
    icone: { ios: 'shippingbox.fill', android: 'inventory_2', web: 'inventory_2' },
    rota: null,
  },
] as const;