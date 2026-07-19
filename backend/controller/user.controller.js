import { userModel } from "../model/user.model.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
const createResponse = (res, code = 200, success = true, data = [], message = '', token = '', error = false) => {
    return res.json({
        code,
        success,
        message,
        data,
        token,
        error
    })
}

export const register = async (req, res) => {
    try {
        const { name, address, password } = req.body;
        const isExist = await userModel.findOne({ name });
        if (isExist) {
            return createResponse(res, 409, false, [], 'user already exist...', '', true);
        }
        else {
            const hashPassword = await bcrypt.hash(password, 10);
            const data = new userModel({ name, address, password: hashPassword });
            const result = await data.save();
            return createResponse(res, 200, true, result, 'user registered successfully..', '', false);
        }
    }
    catch (error) {
        console.log(error);
        return createResponse(res, 500, false, [], 'internal error', '', true);
    }
}


export const login = async (req, res) => {
    try {
        const { name, password } = req.body;
        const isExist = await userModel.findOne({ name });
        if (!isExist) {
            return createResponse(res, 404, false, [], 'user not exist...', '', true);
        }
        else {
            const token = await jwt.sign({ _id: isExist?._id, name: isExist?.name }, `${process.env.SECRET}`, { expiresIn: '24h' });
            const comparePassword = await bcrypt.compare(password, isExist?.password);
            if (!comparePassword) {
                return createResponse(res, 401, false, [], 'user password not match..', '', false);
            }
            else {
                return createResponse(res, 200, true, isExist, 'user registered successfully..', token, false);
            }
        }
    }
    catch (error) {
        console.log(error);
        return createResponse(res, 500, false, [], 'internal error', '', true);
    }
}