import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'

const dataPersistencePlugin = () => {
  return {
    name: 'data-persistence',
    configureServer(server) {
      const handleFilePersistence = (urlPath, filePath, req, res, next) => {
          if (req.url !== urlPath && req.originalUrl !== urlPath) { // simple check, might need robust routing if strict
             return next();
          }

          if (req.method === 'POST') {
            let body = '';
            req.on('data', chunk => {
              body += chunk.toString();
            });
            req.on('end', () => {
              try {
                const newData = JSON.parse(body);
                
                let currentData = [];
                if (fs.existsSync(filePath)) {
                  const fileContent = fs.readFileSync(filePath, 'utf-8');
                  currentData = fileContent ? JSON.parse(fileContent) : [];
                }
                
                // Add new data to the beginning (or end? usually end for users, beginning for feed stuff)
                // For consistency with previous code, let's just unshift. 
                // However, for users, we usually want to find if it exists. 
                // This middleware is "dumb" storage. Business logic checks duplicates.
                // But wait, the AuthContext needs to check if user exists. 
                // So this endpoint should probably return the list or allow appending.
                // The previous implementation was simple append. 
                // Let's stick to append for now.
                currentData.push(newData); // Changed to push for consistency with typical array addition order, though previous was unshift.
                
                fs.writeFileSync(filePath, JSON.stringify(currentData, null, 2));
                
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ success: true }));
              } catch (error) {
                console.error('Error saving data:', error);
                res.statusCode = 500;
                res.end(JSON.stringify({ error: 'Failed to save data' }));
              }
            });
          } else if (req.method === 'GET') {
             try {
                if (fs.existsSync(filePath)) {
                  const fileContent = fs.readFileSync(filePath, 'utf-8');
                  res.setHeader('Content-Type', 'application/json');
                  res.end(fileContent || '[]');
                } else {
                  res.setHeader('Content-Type', 'application/json');
                  res.end('[]');
                }
             } catch (error) {
                console.error('Error reading data:', error);
                res.statusCode = 500;
                res.end(JSON.stringify({ error: 'Failed to read data' }));
             }
          } else {
            next();
          }
      }

      server.middlewares.use('/api/generations', (req, res, next) => {
         const filePath = path.resolve('src/data/generations.json');
         // Re-implement the unshift logic for generations specifically if we want that order
         if (req.method === 'POST') {
            let body = '';
            req.on('data', chunk => { body += chunk.toString(); });
            req.on('end', () => {
                try {
                    const newData = JSON.parse(body);
                    let currentData = [];
                    if (fs.existsSync(filePath)) {
                        currentData = JSON.parse(fs.readFileSync(filePath, 'utf-8') || '[]');
                    }
                    currentData.unshift(newData); // Newest first for generations
                    fs.writeFileSync(filePath, JSON.stringify(currentData, null, 2));
                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify({ success: true }));
                } catch(e) {
                    res.statusCode = 500; res.end(JSON.stringify({error: 'Save failed'}));
                }
            });
         } else if (req.method === 'GET') {
             try {
                const data = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf-8') : '[]';
                res.setHeader('Content-Type', 'application/json');
                res.end(data || '[]');
             } catch(e) {
                 res.statusCode = 500; res.end(JSON.stringify({error: 'Read failed'}));
             }
         } else {
             next();
         }
      });

      server.middlewares.use('/api/users', (req, res, next) => {
        const filePath = path.resolve('src/data/users.json');
        if (req.method === 'POST') {
            let body = '';
            req.on('data', chunk => { body += chunk.toString(); });
            req.on('end', () => {
                try {
                    const newData = JSON.parse(body);
                    let currentData = [];
                    if (fs.existsSync(filePath)) {
                         currentData = JSON.parse(fs.readFileSync(filePath, 'utf-8') || '[]');
                    }
                    currentData.push(newData); // Append for users
                    fs.writeFileSync(filePath, JSON.stringify(currentData, null, 2));
                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify({ success: true }));
                } catch(e) {
                    res.statusCode = 500; res.end(JSON.stringify({error: 'Save failed'}));
                }
            });
         } else if (req.method === 'GET') {
             try {
                const data = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf-8') : '[]';
                res.setHeader('Content-Type', 'application/json');
                res.end(data || '[]');
             } catch(e) {
                 res.statusCode = 500; res.end(JSON.stringify({error: 'Read failed'}));
             }
         } else {
             next();
         }
      });
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    dataPersistencePlugin()
  ],
})
