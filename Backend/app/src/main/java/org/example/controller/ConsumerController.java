package org.example.controller;

import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.MeterRegistry;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ConsumerController {

    private final Counter kafkaEventsCounter;
    private final Counter kafkaEventsCounter1;

    public ConsumerController(MeterRegistry meterRegistry) {
        this.kafkaEventsCounter = meterRegistry.counter("kafka_events_received_total", "topic", "testy");
        this.kafkaEventsCounter1 = meterRegistry.counter("kafka_events_received_total", "topic", "testy1");
    }

    @KafkaListener(topics = "testy", groupId = "metrics-consumer-group")
    public void listen(String eventData) {
        System.out.println("Received event: " + eventData);
        kafkaEventsCounter.increment(); // Micrometer increments
    }

    @KafkaListener(topics = "testy1", groupId = "metrics-consumer-group")
    public void listen1(String eventData) {
        System.out.println("Received event: " + eventData);
        kafkaEventsCounter1.increment(); // Micrometer increments
    }
}
