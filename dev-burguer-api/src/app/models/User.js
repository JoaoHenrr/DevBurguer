/*import Sequelize, { Model } from 'sequelize';

class User extends Model {
  static init(sequelize) {
    Model.init(
      {
        name: Sequelize.STRING,
        email: Sequelize.STRING,
        password_hash: Sequelize.STRING,
        admin: Sequelize.BOOLEAN,
      },
      {
        sequelize,
        tableName: 'users',
      },
    );
  };
};

export default User; */
/** biome-ignore-all lint/complexity/noThisInStatic: static Model.init is used to configure the model and requires the class context */

import Sequelize, { Model } from 'sequelize';

class User extends Model {
  static init(sequelize) {
    super.init(
      {
        id: {
          type: Sequelize.UUID,
          primaryKey: true,
          defaultValue: Sequelize.UUIDV4,
        },

        name: {
          type: Sequelize.STRING,
        },

        email: {
          type: Sequelize.STRING,
        },

        password_hash: {
          type: Sequelize.STRING,
        },

        admin: {
          type: Sequelize.BOOLEAN,
        },
      },
      {
        sequelize,
        tableName: 'users',
        timestamps: true,
        underscored: true,
      },
    );

    return this;
  }
}

export default User;
