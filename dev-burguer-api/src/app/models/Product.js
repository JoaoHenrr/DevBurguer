/** biome-ignore-all lint/complexity/noThisInStatic: static Model.init is used to configure the model and requires the class context */
import Sequelize, { Model } from 'sequelize';

class Product extends Model {
  static init(sequelize) {
    super.init(
      {
        name: Sequelize.STRING,

        price: Sequelize.INTEGER,

        /* category: Sequelize.STRING, */

        path: Sequelize.STRING,

        offer: Sequelize.BOOLEAN,

        url: {
          type: Sequelize.VIRTUAL,

          get() {
            return `https://devburguer-ydcs.onrender.com/product-file/${this.path}`;
          },
        },
      },
      {
        sequelize,
        tableName: 'products',
        timestamps: true,
        underscored: true,
      },
    );
    return this;
  }

  static associate(models) {
      this.belongsTo(models.Category, {
      foreignKey: 'category_id',
      as: 'category',
    });
  }
}

export default Product;
