/** biome-ignore-all lint/complexity/noThisInStatic: static Model.init is used to configure the model and requires the class context */
import Sequelize, { Model } from 'sequelize';

class Category extends Model {
  static init(sequelize) {
    super.init(
      {
        name: Sequelize.STRING,
        path: Sequelize.STRING,
        url: {
          type: Sequelize.VIRTUAL,

          get() {
            return `https://devburguer-ydcs.onrender.com/category-file/${this.path}`;
          },
        },
      },
      {
        sequelize,
        tableName: 'categories',
        timestamps: true,
        underscored: true,
      },
    );

    return this;
  }
}

export default Category;
