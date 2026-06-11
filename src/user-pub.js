import express from 'express';
import { kafka } from './client.js';

const userPub = kafka.producer();

export const connectProducer = async () => {
    await userPub.connect();
};

export const publishUser = async (req, res) => {
    try {
        const user = req.body;
        console.log('Publishing user:', user);
        await userPub.send({
            topic: 'notification',
            messages: [
                { value: JSON.stringify(user) },
            ],
        });
        res.json({ message: 'User published to Kafka' });
    } catch (error) {
        console.error('Error publishing user:', error);
        res.status(500).json({ message: 'Failed to publish user' });
    }
}

export default publishUser;