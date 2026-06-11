import { kafka } from './client.js';

const notificationSub = kafka.consumer({ groupId: 'notification-group' });

export const startNotificationSub = async () => {
    await notificationSub.connect();
    await notificationSub.subscribe({ topic: 'notification', fromBeginning: true });

    notificationSub.run({
        eachMessage: async ({ topic, partition, message }) => {
            const user = JSON.parse(message.value.toString());

            console.log(`Received notification for user: ${user.name}`);
        }
    });
};