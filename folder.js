const fs = require('fs');
const path = require('path');

const structure = {
  client: {
    public: {},
    src: {
      assets: {},
      components: {},
      pages: {},
      features: {},
      services: {},
      context: {},
      hooks: {},
      utils: {},
    },
  },
  server: {
    controllers: {
      'authController.js': '',
      'storyController.js': '',
      'mergeRequestController.js': '',
    },
    models: {
      'User.js': '',
      'Story.js': '',
      'MergeRequest.js': '',
    },
    routes: {
      'authRoutes.js': '',
      'storyRoutes.js': '',
      'mergeRequestRoutes.js': '',
    },
    middlewares: {
      'authMiddleware.js': '',
    },
    config: {
      'db.js': '',
    },
    utils: {
      'checkDiff.js': '',
    },
  },
};

function createStructure(basePath, obj) {
  for (const key in obj) {
    const newPath = path.join(basePath, key);
    if (typeof obj[key] === 'string') {
      fs.writeFileSync(newPath, obj[key]);
    } else {
      if (!fs.existsSync(newPath)) {
        fs.mkdirSync(newPath, { recursive: true });
        console.log('Created:', newPath);
      }
      createStructure(newPath, obj[key]);
    }
  }
}

fs.mkdirSync('story-collab-app', { recursive: true });
process.chdir('story-collab-app');
createStructure(process.cwd(), structure);

// Create root files
fs.writeFileSync('.gitignore', 'node_modules\n.env\n');
fs.writeFileSync('README.md', '# Story Collab App');
console.log('✅ Project folders generated!');
