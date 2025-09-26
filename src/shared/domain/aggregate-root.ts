import { BaseEntity } from './entities/base.entity';
import { DomainEvent } from './events/domain-event.interface';
import { UuidVO } from './value-objects/uuid.vo';

export abstract class AggregateRoot extends BaseEntity {
  private _domainEvents: DomainEvent[] = [];

  constructor(id?: UuidVO) {
    super(id);
  }

  get domainEvents(): DomainEvent[] {
    return [...this._domainEvents];
  }

  protected addDomainEvent(event: DomainEvent): void {
    this._domainEvents.push(event);
  }

  clearEvents(): void {
    this._domainEvents = [];
  }

  markEventsForDispatch(): void {
    // Events will be dispatched by the infrastructure layer
  }
}