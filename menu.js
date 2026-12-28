// Everything the restaurant would edit: dishes, prices (euros) and both languages.
const MENU = [
  { id: 'bowls', en: 'Bowls', es: 'Boles', dishes: [
    { id: 'ramen', price: 12, color: '#ffc31f', en: ['Ramen', 'pork, soft egg, spring onion, nori'], es: ['Ramen', 'cerdo, huevo tierno, cebolleta, nori'] },
    { id: 'salad', price: 8, color: '#ff9cc6', en: ['Green salad', 'leaves, tomato, feta'], es: ['Ensalada verde', 'hojas verdes, tomate, feta'] },
  ] },
  { id: 'plates', en: 'Plates', es: 'Platos', dishes: [
    { id: 'burger', price: 13, color: '#5cc3ff', en: ['Burger', 'beef, cheese, tomato, house sauce'], es: ['Hamburguesa', 'ternera, queso, tomate, salsa de la casa'] },
    { id: 'pasta', price: 11, color: '#5fd99a', en: ['Pasta', 'meatballs, tomato sauce, basil'], es: ['Pasta', 'albóndigas, salsa de tomate, albahaca'] },
    { id: 'sushi', price: 15, color: '#ff7a59', en: ['Sushi', 'salmon, tuna, egg and four rolls'], es: ['Sushi', 'salmón, atún, huevo y cuatro rollos'] },
  ] },
  { id: 'share', en: 'To share', es: 'Para compartir', dishes: [
    { id: 'pizza', price: 14, color: '#b9a2ff', en: ['Pizza', 'pepperoni, mozzarella, basil'], es: ['Pizza', 'pepperoni, mozzarella, albahaca'] },
    { id: 'tacos', price: 9, color: '#ff9cc6', en: ['Tacos', 'beef, lettuce, lime'], es: ['Tacos', 'ternera, lechuga, lima'] },
    { id: 'fries', price: 4, color: '#5cc3ff', en: ['Fries', 'with ketchup'], es: ['Patatas fritas', 'con kétchup'] },
  ] },
];

const TEXT = {
  en: {
    title: 'Corner Table | Menu', est: 'est. 2009 · cash only', ask: 'Questions? Just ask us!',
    madeUp: 'Made-up restaurant, demo menu. Made by', sections: 'Menu sections', switchTo: 'English. Cambiar a Español',
    add: 'Add', addDish: 'Add {d}', inOrder: '{n} in your order', view: 'See order', total: 'Total',
    order: 'Your order', waiter: 'Show this to your waiter', forWaiter: 'Hello! We would like',
    note: 'Nothing is sent. Show this screen to your waiter to order.', noteWaiter: 'Cash only, please.',
    edit: 'Change the order', close: 'Close', more: 'One more {d}', less: 'One less {d}',
    item: 'item', items: 'items',
  },
  es: {
    title: 'Corner Table | Carta', est: 'desde 2009 · solo efectivo', ask: '¿Dudas? ¡Pregúntanos!',
    madeUp: 'Restaurante inventado, carta de demostración. Hecho por', sections: 'Secciones de la carta', switchTo: 'Español. Switch to English',
    add: 'Añadir', addDish: 'Añadir {d}', inOrder: '{n} en tu pedido', view: 'Ver pedido', total: 'Total',
    order: 'Tu pedido', waiter: 'Enséñaselo al camarero', forWaiter: '¡Hola! Queremos',
    note: 'No se envía nada. Enseña esta pantalla al camarero para pedir.', noteWaiter: 'Solo efectivo, por favor.',
    edit: 'Cambiar el pedido', close: 'Cerrar', more: 'Uno más de {d}', less: 'Uno menos de {d}',
    item: 'plato', items: 'platos',
  },
};
