const { User } = require('../models');
const { validateUser } = require('../validators/userValidator');

exports.getAll = async (req, res, next) => {
  try{
    const users = await User.findAll({ order: [['createdAt','DESC']] });
    res.json(users);
  }catch(err){ next(err); }
};

exports.getById = async (req, res, next) => {
  try{
    const user = await User.findByPk(req.params.id);
    if(!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  }catch(err){ next(err); }
};

exports.create = async (req, res, next) => {
  try{
    const value = await validateUser(req.body);
    const existing = await User.findOne({ where: { email: value.email } });
    if(existing) return res.status(409).json({ message: 'Email already in use' });
    const user = await User.create(value);
    res.status(201).json(user);
  }catch(err){ 
    if(err.isJoi) return res.status(400).json({ message: err.message, details: err.details });
    next(err); 
  }
};

exports.update = async (req, res, next) => {
  try{
    const user = await User.findByPk(req.params.id);
    if(!user) return res.status(404).json({ message: 'User not found' });
    const value = await validateUser(req.body, { allowPartial: true });
    await user.update(value);
    res.json(user);
  }catch(err){
    if(err.isJoi) return res.status(400).json({ message: err.message, details: err.details });
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try{
    const user = await User.findByPk(req.params.id);
    if(!user) return res.status(404).json({ message: 'User not found' });
    await user.destroy();
    res.status(204).send();
  }catch(err){ next(err); }
};
