import { Query } from '@shared/application/query/query.interface';

export class GetUserByIdQuery implements Query {
  constructor(public readonly userId: string) {}
}