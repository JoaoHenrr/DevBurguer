
import * as Yup from 'yup';
import stripe from '../../../config/stripe.js';
import Product from '../../models/Product.js';

class CreatePaymentIntentController {
  async store(request, response) {
    const schema = Yup.object({
      products: Yup.array()
        .required()
        .min(1)
        .of(
          Yup.object({
            id: Yup.number().required(),
            quantity: Yup.number()
              .required()
              .integer()
              .positive(),
          })
        ),
    });

    try {
      const { products } = await schema.validate(request.body, {
        abortEarly: false,
        strict: true,
      });

      // Obtém os IDs dos produtos
      const productIds = products.map(product => product.id);

      // Impede produtos duplicados
      if (new Set(productIds).size !== productIds.length) {
        return response.status(400).json({
          error: 'Existem produtos duplicados no pedido.',
        });
      }

      // Busca os produtos diretamente no banco de dados
      const databaseProducts = await Product.findAll({
        where: {
          id: productIds,
        },
      });

      // Verifica se todos os produtos existem
      if (databaseProducts.length !== products.length) {
        return response.status(400).json({
          error: 'Um ou mais produtos não foram encontrados.',
        });
      }

      // Taxa de entrega: R$ 5,00 (500 centavos)
      const deliveryTax = 500;

      // Calcula o valor usando os preços do banco de dados
      const amount = products.reduce((total, item) => {
        const product = databaseProducts.find(
          product => product.id === item.id
        );

        return total + Number(product.price) * item.quantity;
      }, deliveryTax);

      // Cria o pagamento no Stripe
      const paymentIntent = await stripe.paymentIntents.create({
        amount,
        currency: 'brl',
        automatic_payment_methods: {
          enabled: true,
        },
        metadata: {
          userId: String(request.userId),
        },
      });

      return response.status(200).json({
        clientSecret: paymentIntent.client_secret,
      });

    } catch (error) {
      console.error('Erro Stripe:', error);

      if (error.name === 'ValidationError') {
        return response.status(400).json({
          error: error.errors,
        });
      }

      return response.status(500).json({
        error: 'Não foi possível criar o pagamento.',
      });
    }
  }
}

export default new CreatePaymentIntentController();
