import express from 'express';
import morgan from 'morgan';
import { kafkaAdmin } from './client.js';
import publishUser, { connectProducer } from './user-pub.js';
import { startNotificationSub } from './notification-sub.js';


const app = express();

app.use(morgan('dev'));
app.use(express.json());

app.get('/api/hello', (req, res) => {
    res.json({ message: 'Hello from the server!' });
});
app.post('/api/publish-user', publishUser);

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
    await kafkaAdmin();
    await connectProducer();
    await startNotificationSub();

    console.log(`Server is running on port ${PORT}`);
});