function contains(store, product) {
  let found = false;
  Object.values(store).forEach(item => {
    if (item === product)
      found = true;

    if (typeof (item) === 'object')
      found = contains(item, product);
  });
  return found;
}

const almacen = {
  'estanteria1': {
    'cajon1': {
      'producto1': 'coca-cola',
      'producto2': 'fanta',
      'producto3': 'sprite'
    }
  },
  'estanteria2': {
    'cajon1': 'vacio',
    'cajon2': {
      'producto1': 'pantalones',
      'producto2': 'camiseta' // <- ¡Está aquí!
    }
  }
}

console.log(contains(almacen, 'camiseta')); // true

const otroAlmacen = {
  'baul': {
    'fondo': {
      'objeto': 'cd-rom',
      'otro-objeto': 'disquette',
      'otra-cosa': 'mando'
    }
  }
}

console.log(contains(otroAlmacen, 'gameboy')); // false
