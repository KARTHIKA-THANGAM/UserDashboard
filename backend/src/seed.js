// Simple seed runner: node src/seed.js
const { sequelize, User } = require('./models');

async function run(){
  await sequelize.sync({ force: true });
  await User.bulkCreate([
    {
      name: 'Leanne Graham',
      username: 'Bret',
      email: 'Sincere@april.biz',
      phone: '1-770-736-8031 x56442',
      company: { name: 'Romaguera-Crona' },
      address: { city: 'Gwenborough', zipcode: '92998-3874', geo: { lat: ' -37.3159', lng: '81.1496' } }
    },
    {
      name: 'Ervin Howell',
      username: 'Antonette',
      email: 'Shanna@melissa.tv',
      phone: '010-692-6593 x09125',
      company: { name: 'Deckow-Crist' },
      address: { city: 'Wisokyburgh', zipcode: '90566-7771', geo: { lat: '-43.9509', lng: '-34.4618' } }
    }
  ]);
  console.log('Seeded');
  process.exit(0);
}

run().catch(e=>{ console.error(e); process.exit(1); });
