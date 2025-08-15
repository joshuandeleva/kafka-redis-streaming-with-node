import { Kafka, Partitioners } from "kafkajs";

const kafka = new Kafka({
      clientId: 'my-app',
      brokers: ['localhost:9092'],
})

const producer = kafka.producer({
      createPartitioner: Partitioners.LegacyPartitioner
})

const consumer = kafka.consumer({ groupId: 'test-group' })

await consumer.connect()
await consumer.subscribe({ topic: 'test-topic', fromBeginning: true })

await consumer.run({
  eachMessage: async ({ topic, partition, message }) => {
    console.log({
      value: message.value.toString(),
    })
  },
})