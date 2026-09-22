'use strict';

// Amplía la categoría comercial de propiedad (remate/renta/compra_venta) a 5 valores,
// agregando 'contado' y 'credito' — pedido del dueño del negocio para poder subclasificar
// propiedades de la línea de remates también por forma de pago, igual que ya se hace con
// 'renta' y 'compra_venta'. No confundir con `businessLine` (Property.businessLine), que es
// el eje independiente de las 5 secciones públicas de /propiedades — ver comentario en
// CATEGORY_VARIANTS (client/src/utils/constants.js). Ver server/src/models/Property.js.
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.changeColumn('properties', 'category', {
      type: Sequelize.ENUM('remate', 'renta', 'compra_venta', 'contado', 'credito'),
      allowNull: false,
      defaultValue: 'remate',
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.changeColumn('properties', 'category', {
      type: Sequelize.ENUM('remate', 'renta', 'compra_venta'),
      allowNull: false,
      defaultValue: 'remate',
    });
  },
};
