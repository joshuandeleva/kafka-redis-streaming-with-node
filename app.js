import { Kafka, Partitioners } from "kafkajs";

const kafka = new Kafka({
      clientId: 'my-app',
      brokers: ['localhost:9092'],
})

const producer = kafka.producer({
      createPartitioner: Partitioners.LegacyPartitioner
})

await producer.connect()

await producer.send({
      topic: 'test-topic',
      messages: [
            { value: 'Hello KafkaJS  lets go!' },
      ],
})
