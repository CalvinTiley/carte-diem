import { EventAction, EventEntity } from "../enums";

export const EventType = {
    CatalogCreated: `${EventEntity.Catalog}.${EventAction.Created}`,
} as const;
