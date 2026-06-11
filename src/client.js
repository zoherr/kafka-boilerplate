import {Kafka} from 'kafkajs';

export const kafka = new Kafka({
  clientId: 'my-app',
  brokers: ['localhost:9092']
});

export const kafkaAdmin = async () => {
    const admin = kafka.admin();
    await admin.connect();
    await admin.createTopics({
        topics: [{ topic: 'notification' }],
    });
    console.log('Topic created');
    await admin.disconnect();
}
