import  {app} from './app.js';
import { PORT } from './config/env.config.js';
const port=PORT;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
}).on('error', (err) => {
    console.error('Failed to start server:', err);
});