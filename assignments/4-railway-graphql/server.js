const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema, GraphQLError } = require('graphql');

const schema = buildSchema(`
  enum SeatClass { SLEEPER AC_3 AC_2 }
  type Train { id: ID!, trainNumber: String!, name: String!, source: String!, destination: String!, availableSeats: Int! }
  type Passenger { id: ID!, name: String!, age: Int!, bookings: [Booking!]! }
  type Booking { pnr: String!, train: Train!, passenger: Passenger!, seatClass: SeatClass!, status: String! }
  input BookingInput { trainId: ID!, passengerName: String!, passengerAge: Int!, seatClass: SeatClass! }
  type Query {
    searchTrains(source: String!, destination: String!): [Train!]!
    bookingByPNR(pnr: String!): Booking
  }
  type Mutation {
    bookTicket(input: BookingInput!): Booking!
    cancelTicket(pnr: String!): Booking!
  }
`);

const trains = [
  { id: '1', trainNumber: '12301', name: 'Rajdhani Express', source: 'Delhi', destination: 'Kolkata', availableSeats: 5 },
  { id: '2', trainNumber: '12951', name: 'Mumbai Rajdhani', source: 'Delhi', destination: 'Mumbai', availableSeats: 1 }
];
const passengers = [];
const bookings = [];

const fail = (message, code) => {
  throw new GraphQLError(message, null, null, null, null, null, { code });
};

// Methods on these objects resolve the nested fields only when requested
const toPassenger = (p) => ({ ...p, bookings: () => bookings.filter(b => b.passengerId === p.id).map(toBooking) });
const toBooking = (b) => ({
  ...b,
  train: () => trains.find(t => t.id === b.trainId),
  passenger: () => toPassenger(passengers.find(p => p.id === b.passengerId))
});

function newPNR() {
  let pnr;
  do pnr = String(Math.floor(1e9 + Math.random() * 9e9));
  while (bookings.some(b => b.pnr === pnr));
  return pnr;
}

const root = {
  searchTrains: ({ source, destination }) => trains.filter(t =>
    t.source.toLowerCase() === source.toLowerCase() &&
    t.destination.toLowerCase() === destination.toLowerCase()),

  bookingByPNR: ({ pnr }) => {
    const booking = bookings.find(b => b.pnr === pnr);
    return booking ? toBooking(booking) : fail(`No booking found for PNR ${pnr}`, 'PNR_NOT_FOUND');
  },

  bookTicket: ({ input }) => {
    const { trainId, passengerName, passengerAge, seatClass } = input;
    const train = trains.find(t => t.id === trainId);
    if (!train) fail('Train not found', 'TRAIN_NOT_FOUND');
    if (!passengerName.trim() || passengerAge <= 0) fail('Enter a valid passenger name and age', 'BAD_INPUT');
    if (train.availableSeats <= 0) fail(`No seats available on ${train.name}`, 'NO_SEATS');

    let passenger = passengers.find(p => p.name === passengerName && p.age === passengerAge);
    if (!passenger) {
      passenger = { id: String(passengers.length + 1), name: passengerName, age: passengerAge };
      passengers.push(passenger);
    }
    train.availableSeats--;
    const booking = { pnr: newPNR(), trainId, passengerId: passenger.id, seatClass, status: 'CONFIRMED' };
    bookings.push(booking);
    return toBooking(booking);
  },

  cancelTicket: ({ pnr }) => {
    const booking = bookings.find(b => b.pnr === pnr);
    if (!booking) fail(`No booking found for PNR ${pnr}`, 'PNR_NOT_FOUND');
    if (booking.status === 'CANCELLED') fail('Ticket is already cancelled', 'ALREADY_CANCELLED');
    booking.status = 'CANCELLED';
    trains.find(t => t.id === booking.trainId).availableSeats++;
    return toBooking(booking);
  }
};

const app = express();
app.use('/graphql', graphqlHTTP({ schema, rootValue: root, graphiql: true }));
app.listen(4000, () => console.log('GraphiQL: http://localhost:4000/graphql'));
