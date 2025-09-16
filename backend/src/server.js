require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./models');

const PORT = process.env.PORT || 4000;

async function start(){
  try{
    await sequelize.sync(); // sync models to DB
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  }catch(err){
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
