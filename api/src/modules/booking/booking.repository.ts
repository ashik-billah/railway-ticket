import { ObjectId } from "mongodb";

import { bookingsCollection, type Booking } from "./booking.model.ts";

const insert = async (booking: Booking): Promise<Booking> => {
  await bookingsCollection.insertOne(booking);
  return booking;
};

const findById = (bookingId: ObjectId): Promise<Booking | null> =>
  bookingsCollection.findOne({ _id: bookingId });

const findByOwner = (
  userId: string,
  skip: number,
  limit: number
): Promise<Booking[]> =>
  bookingsCollection
    .find({ userId })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .toArray();

const countByOwner = (userId: string): Promise<number> =>
  bookingsCollection.countDocuments({ userId });

const findAll = (skip: number, limit: number): Promise<Booking[]> =>
  bookingsCollection
    .find({})
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .toArray();

const countAll = (): Promise<number> => bookingsCollection.countDocuments({});

const findByProviderTransactionId = (
  providerTransactionId: string
): Promise<Booking | null> =>
  bookingsCollection.findOne({ providerTransactionId });

/**
 * MongoDB duplicate-key error for the approved unique index on
 * `bookings.providerTransactionId`.
 */
const isDuplicateProviderTransactionId = (error: unknown): boolean =>
  typeof error === "object" &&
  error !== null &&
  "code" in error &&
  (error as { code?: unknown }).code === 11000;

export default {
  insert,
  findById,
  findByOwner,
  countByOwner,
  findAll,
  countAll,
  findByProviderTransactionId,
  isDuplicateProviderTransactionId,
};
