const { canSave, createStore } = require('./createStore');
const { clients, industries, libraryResources } = require('./seedData');

module.exports = {
  canSave,
  library: createStore({
    table: 'library_resources',
    columns: ['id', 'title', 'category', 'year', 'format', 'size', 'description', 'downloadUrl', 'publishedDate'],
    orderBy: 'publishedDate DESC, year DESC',
    seed: libraryResources
  }),
  clients: createStore({
    table: 'clients',
    columns: ['id', 'name', 'category', 'priority', 'logo'],
    orderBy: 'priority ASC, name ASC',
    seed: clients
  }),
  industries: createStore({
    table: 'industries',
    columns: ['id', 'name', 'description', 'services', 'categories', 'image', 'position'],
    jsonColumns: ['services', 'categories'],
    orderBy: 'position ASC, name ASC',
    seed: industries
  })
};
