export const site = {
  name: 'Rustem’s Food',
  slogan: 'Вкус, который хочется повторить',
  city: 'Бухара, Узбекистан',
  hours: '09:00–03:00',
  phones: [
    { display: '+998 91 447 88 08', tel: '+998914478808' },
    { display: '+998 93 445 88 08', tel: '+998934458808' },
  ],
} as const;

export const formatPrice = (sum: number) =>
  `${sum.toLocaleString('ru-RU').replace(/ |,/g, ' ')} сум`;
