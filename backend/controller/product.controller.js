import { productModel } from "../model/product.model.js";


const createResponse = (res, code = 200, success = true, data = [], message = '', error = false) => {
    return res.json({
        code,
        success,
        message,
        data,
        error
    })
}

export const createProduct = async (req, res) => {
    try
    {
        const {title,description,prize,stock}=req.body;
        const isExits=await productModel.findOne({title});
        if(isExits)
        {
            return createResponse(res,409,false,[],'product already exists..',true);
        }
        else{
            const data=new productModel({title,description,prize,stock});
            const result=await data.save();
            return createResponse(res,200,true,result,'product registered...',false);
        }
    }
    catch(err)
    {
        console.log(err);
        return createResponse(res,500,false,[],'internal server error',true);
    }
}


export const getProduct = async (req, res) => {
    try
    {
        const isExits=await productModel.find();
        if(!isExits)
        {
            return createResponse(res,409,false,[],'product not exists..',true);
        }
        else{
            return createResponse(res,200,true,isExits,'product founded...',false);
        }
    }
    catch(err)
    {
        console.log(err);
        return createResponse(res,500,false,[],'internal server error',true);
    }
}



export const delProduct = async (req, res) => {
    try
    {
        const {id}=req.params;
        const isExits=await productModel.deleteOne({_id:id});
        if(!isExits)
        {
            return createResponse(res,409,false,[],'product not exists..',true);
        }
        else{
            return createResponse(res,200,true,isExits,'product deleted...',false);
        }
    }
    catch(err)
    {
        console.log(err);
        return createResponse(res,500,false,[],'internal server error',true);
    }
}

export const editProduct = async (req, res) => {
    try
    {
        const {title,description,prize,stock}=req.body;
        const {id}=req.params;
        const isExits=await productModel.updateOne({_id:id},{$set:{title,description,prize,stock}});
        if(!isExits)
        {
            return createResponse(res,409,false,[],'product not exists..',true);
        }
        else{
            return createResponse(res,200,true,isExits,'product edited...',false);
        }
    }
    catch(err)
    {
        console.log(err);
        return createResponse(res,500,false,[],'internal server error',true);
    }
}