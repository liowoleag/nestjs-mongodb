import { DomainEvent } from '@shared/domain/events/domain-event.interface';

export class UserCreatedEvent implements DomainEvent {
  readonly aggregateId: string;
  readonly eventName = 'UserCreated';
  readonly occurredOn: Date;
  readonly eventVersion = 1;

  constructor(
    aggregateId: string,
    public readonly email: string,
    public readonly name: string,
  ) {
    this.aggregateId = aggregateId;
    this.occurredOn = new Date();
  }
}