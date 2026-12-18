// biome-ignore assist/source/organizeImports: <>
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import * as Yup from 'yup';
import User from '../models/User.js';
import authConfig from './../../config/auth.js';

class SessionController {
    async store(request, response) {
        const schema = Yup.object({
            email: Yup.string().email().required(),
            password: Yup.string().min(6).required(),
        });

        const isValid = await schema.isValid(request.body, {
            abortEarly: false,
            strict: true,
        });

        if (!isValid) {
            return response.status(400).json({
                error: 'Email ou senha inválidos',
            });
        }

        const { email, password } = request.body;

        const existingUser = await User.findOne({
            where: { email },
        });
        
        if (!existingUser) {
            return response.status(400).json({
                error: 'Email ou senha incorretos',
            });
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            existingUser.password_hash,
        );

        if (!isPasswordCorrect) {
            return response.status(400).json({
                error: 'Email ou senha incorretos',
            });
        }

        const token = jwt.sign(
            { id: existingUser.id, admin: existingUser.admin, name: existingUser.name, },
            authConfig.secret,
            { expiresIn: authConfig.expiresIn },
        );

        return response.status(200).json({
            id: existingUser.id,
            name: existingUser.name,
            email: existingUser.email,
            admin: existingUser.admin,
            token,
        });
    }


    async show(request, response) {
        const user = await User.findByPk(request.userId);

        if (!user) {
            return response.status(401).json({
                error: 'Usuário não encontrado',
            });
        }

        return response.status(200).json({
            id: user.id,
            name: user.name,
            email: user.email,
            admin: user.admin,
        });
    }

}

export default new SessionController();

